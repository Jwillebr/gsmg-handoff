// S14: record the independent catalog/cover comparison, without acquiring book text.
const fs=require('node:fs');
const {digest}=require('./tester.cjs');
const catalogBytes=fs.readFileSync(process.argv[2]),libraryCover=fs.readFileSync(process.argv[3]),attachment=fs.readFileSync(process.argv[4]);
const catalog=JSON.parse(catalogBytes.toString('utf8'));
if(catalog.key!=='/books/OL26821796M'||catalog.title!=='Cosmic Duality'||!catalog.covers?.includes(8487777))throw new Error('Unexpected catalog record');
if(digest(attachment)!=='3a9b0a6ecacef83e1ef9f688303105570b3dcae95fd82be75f1fcbd2f5fddd04')throw new Error('S13 attachment changed');
console.log(JSON.stringify({id:'S14-2026-11-28',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 catalog:{source:'https://openlibrary.org/books/OL26821796M.json',sha256:digest(catalogBytes),key:catalog.key,title:catalog.title,
  publishers:catalog.publishers,publishDate:catalog.publish_date,isbn10:catalog.isbn_10,isbn13:catalog.isbn_13,coverIds:catalog.covers,
  recordRevision:catalog.revision||null,lastModified:catalog.last_modified||null},
 cover:{source:'https://covers.openlibrary.org/b/id/8487777-L.jpg',sha256:digest(libraryCover),bytes:libraryCover.length},
 s13AttachmentSha256:digest(attachment),byteIdenticalImages:attachment.equals(libraryCover),
 manualVisualComparison:{method:'Direct visual comparison of both full cover images; not a pixel-identity or automated similarity assertion',
  matchingFeatures:['Cosmic Duality title','Mysteries of the Unknown series placement on the catalog cover','Dark stepped rectangular frame','Star-filled yin-yang disc','Upper white and lower yellow bright centers'],
  conclusion:'The attachment depicts the same cover design as the cataloged Time-Life Cosmic Duality volume.'},
 limits:'A shared cover design does not identify the exact printing or ISBN of the posted copy. The catalog record describes its own edition (1991); other editions may share artwork. No book contents or required book-based password has been established. No purchase, borrowing, account login or AES test was performed.'
},null,2));
