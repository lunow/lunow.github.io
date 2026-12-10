---
title: "Connecting the Notion API with Google Docs"
abstract: "Finally it's here. We waited for years, and now the Notion API is available as a beta. Our content is free! The possibilities are endless, and nothing stands in the way of integrating it into every tool. Except for the limited feature set. But it's already enough to connect it with Google Docs."
categories: "Notion"
background: "trioson"
---

# Where we start

Notion is a knowledge base, task manager, calendar and everything else you need in your modern digital life. In one team we used it to write a long text. Really long. More than 300 pages. Split into many small sections and stored in a database, it worked perfectly for the writing. But the revision and everything after that should happen in a Google Drive document.

The HTML export works and gets you the data, but with the API it's now much more elegant and easier to control. So let's pull out all the content with a small script and push it over into a Google Drive document. Nothing easier than that!


# Query all entries from a Notion Database

The basic principle is the same in both applications: you create an automated user (Notion: bot, Google: service account). It authenticates with a token, gets invited to specific content and receives read and write permissions.

In Notion, create an [integration](https://www.notion.com/my-integrations) and copy the token. Then create a new database and add the bot you just created via the "Share" menu of the page. To talk to the database you need its ID, which you find in the URL:

https://notion.so/[workspace name]/**[DATABASE ID]**

With these two pieces of information you can write a simple script that pulls all entries from the database:

```javascript
const { Client } = require('@notionhq/client');
const async = require('async');
const _ = require('lodash');

const AUTH_TOKEN = '[YOUR TOKEN HERE]';
const DATABASE_ID = '[YOUR DATABASE ID HERE]';

const notion = new Client({ 
	auth: AUTH_TOKEN 
});

const fetchDatabase = async() => {
	let results = [];
	let finished = false;
	
	// QUERY ALL ENTRIES FROM DATABASE
	await async.until(
		//test
		function test(cb) {
			cb(null, finished);
		},

		//iteratee
		async function() {
			const response = await notion.databases.query({ 
				database_id: DATABASE_ID,
				start_cursor: results.length > 0 ? _.last(results).id : undefined,
				sorts: [
					{
						property: 'Sort',
						direction: 'ascending'
					}
				]
			});
			results.push(...response.results);
			finished = !response.has_more;
			
		}
	);
	console.log('all pages have been fetched', results.length);
};
```

And boom, done! After a few moments the whole database sits in the variable `results`, ready for whatever you want to do with it.

The property `start_cursor` lets you query databases with more than 100 entries. Contrary to the API documentation, I could only get the next entries by passing an ID.

Sorting works the same way as in the UI. I created the property `Sort` by hand to keep control over the order.

I like lodash and async. They make my life easier and the code more readable.


# Get Notion Database Entry Content

Now we have a long list of database entries. It holds all the attributes of the database, but the page content is missing. That consists of a number of blocks, and here you have to be careful: not all blocks are returned by the API.

```javascript
const fetchPageContent = async () => {

	await async.eachSeries(results, async function(page) {
		const response = await notion.blocks.children.list({ 
			block_id: page.id 
		});
		if(response.has_more) {
			console.log('WARNING!!! Page has more content. Implement the loop you lazy...');
		}

		console.log('page content:', response.results);
	});

};
```

The blocks API reads all blocks of the page. This query is limited to 100 results as well, so for very long pages you need a loop again.


# Do something with the Notion content

For example, turn it into a Google Drive document. So I have this long database with many hundreds of text snippets. They get read as shown above and now combined into a single Google Drive document.


## Create a Google service account

The most convenient way is to create a service account. Google can do "a bit" more than Notion, so don't get distracted.

1. Create a [new project](https://console.cloud.google.com/projectcreate) in the Google Cloud Console.
2. Go to "APIs & Services" > ["Library"](https://console.cloud.google.com/apis/library), search for Google Docs and enable the API for the new project.
3. Also in "APIs & Services" > ["Credentials"](https://console.cloud.google.com/apis/credentials), click "+ Create credentials" at the top centre and choose "Service account".
4. Follow the wizard, pick a name and download a JSON file with the credentials at the end.
5. I save this file as `creds.json` (don't forget to add it to your .gitignore, we never check credentials into Git!)

Now the account you just created needs access to a document. Create [a new document](https://docs.new/) and invite the service account via "Share". There is no need to notify it by e-mail.


## Use the service account with Node.js

By now it's finally super easy to access the Google API.

```javascript
const docs = require("@googleapis/docs");
const auth = new docs.auth.GoogleAuth({
	keyFilename: 'creds.json',
	scopes: ['https://www.googleapis.com/auth/documents']
});
const authClient = await auth.getClient();

const client = await docs.docs({
	version: 'v1',
	auth: authClient
});

const DOCUMENT_ID = '[INSERT YOUR ID HERE]';
```

The `creds.json` file lives in the root directory, the Google Docs API has to be enabled in the console and the ID is in the URL, just like with Notion.


## Write into a Google Drive document

This took me a bit longer. The documentation is very extensive, and it's not always easy to find the right part in the right programming language.

What helps is the Node module itself. Nobody stops you from looking at the code in the `node_modules` folder. In VS Code you can right-click everything and jump to the right spot with "Goto Implementation". The Google code is reasonably self-explanatory and documented!

In the end, adding a paragraph is easy. A `batchUpdate` sends a series of commands to the doc.

```javascript
const updateGoogleDoc = async () => {

	const updateResponse = await client.documents.batchUpdate({
		documentId: DOCUMENT_ID,
		requestBody: {
			requests: [
				{
					insertText: {
						endOfSegmentLocation: {},
						text: 'Hello World!'
					}
				},
				{
					insertPageBreak: {
						endOfSegmentLocation: {}
					}
				}
			]
		}
	});
	console.log('done!', updateResponse);

};
```

Every time you call this snippet, it adds the paragraph "Hello World!" and a page break. Now all you need is a few loops to connect the two parts. Have fun!


# Conclusion

The Notion API is a long-awaited and great step towards using all that nicely created content elsewhere. It's in public beta and still very limited. Some additions and changes will surely come. So if you put a script like the one above somewhere in the cloud and let it process away, it should be good at handling errors.

The content format takes some getting used to and is deeply nested, so use the Node debugger to click your way through it in a UI.

I'm very happy about this new tool. Our content is free, and automation can take big steps forward. Finally!
