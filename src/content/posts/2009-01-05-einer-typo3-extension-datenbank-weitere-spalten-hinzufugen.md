---
title: "Adding More Columns to a TYPO3 Extension Database"
abstract: "Let's say you created a great extension with the **Kickstarter**, cheerfully started developing and then realised that you need **more fields**. Or you have already bent **somebody else's extension** so far out of shape that you might as well extend the database too. Then you need a whole lot of patience, a good memory or **the following instructions**. It's fairly easy to add _new columns to a table in the TYPO3 database_. You only have to edit **4 files**."
categories: "TYPO3"
redirect_from: "2009/01/05/einer-typo3-extension-datenbank-weitere-spalten-hinzufugen/"
---

All the files are in the extension's directory, of course. Let's go:

## 1\. ext\_tables.sql
This is where the pure database schema is stored. By pure I mean the SQL commands, written as if you were creating a new database. TYPO3 can turn the changes into UPDATE commands automatically.

## 2\. ext\_tables.php
This file describes how the _entire_ _database_ behaves in the TYPO3 backend. Towards the bottom there is the array **feInterface**, and this is where you have to add the new field.

```javascript
    "feInterface" => array (
        "fe_admin_fieldList" => "sys_language_uid, l18n_parent, l18n_diffsource, hidden, title, street, plz, plz_alt, city, tel, fax, asp_name, asp_mail",
    )
```

## 3\. locallang\_db.xml
Stores the names of the fields for the input in the backend. You have to define a _label_ for each column, ideally in every language you offer, or if you're in a hurry, only in German.

```html
<label index="tx_kiwidbplz_data.plz_alt">Alternative zur PLZ</label>
```

The last part of the attribute _index_ is the new column name.

## 4\. tca.php
This is the most laborious file. It contains instructions for every single column. The best way is to find the entry of a column that has the same format and change it in two places:

```javascript
        "plz_alt" => Array (
            "exclude" => 1,
            "label" => "LLL:EXT:kiwi_db_plz/locallang_db.xml:tx_kiwidbplz_data.plz_alt",
            "config" => Array (
                "type" => "input",
                "size" => "30",
            )
        ),
```

The first is _the key_ ("**plz\_alt**" =\> Array...) of the entry and the _reference to the label_ ("label" =\> "LLL:EXT:kiwi\_db\_plz/locallang\_db.xml:tx\_kiwidbplz\_data.**plz\_alt**").
The **second change** is at the very bottom in the field **types**. The backend follows the order given here.

```php
    "types" => array (
        "0" => array("showitem" => "sys_language_uid;;;;1-1-1, l18n_parent, l18n_diffsource ... plz, plz_alt, city, tel, ...")
    )
```

(a slightly shortened excerpt)

## TYPO3 backend
Once you have made these changes, switch to the TYPO3 **backend**, open the **Extension Manager** and click the **modified extension**. On the extension's page, the script now tells you that a **database update** is needed. Run it, clear the backend cache if necessary, and **done**!
Have fun with your new column, in whichever database it may be!
