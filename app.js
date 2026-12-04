
function copyPhone(btn){var num="+963946601028";
var fb=function(){var f=document.createElement("textarea");f.value=num;f.style.position="fixed";f.style.opacity="0";document.body.append(f);f.select();var ok=document.execCommand("copy");f.remove();if(!ok)throw new Error("x")};
var done=function(){var o=btn.getAttribute("data-o")||btn.textContent;btn.setAttribute("data-o",o);btn.textContent="تم نسخ الرقم بنجاح ✓";setTimeout(function(){btn.textContent=o},2200)};
var fail=function(){btn.textContent="انسخ الرقم الظاهر يدويًا"};
try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(num).then(done,function(){try{fb();done()}catch(e){fail()}})}else{fb();done()}}catch(e){fail()}}
