(function(root){'use strict';
// Owner provisioning is separate. Never put a plaintext token or PIN in this file.
const config=Object.freeze({enabled:false,game:'legendary-adventurers',owner:'Tinygamepals',repo:'game-progress',branch:'main',catalogRevision:1,credentialVersion:1,sessionMinutes:30,profiles:{}});
if(typeof module!=='undefined')module.exports=config;else root.CloudProgressConfig=config;
})(typeof window!=='undefined'?window:globalThis);
