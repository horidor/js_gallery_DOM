"use strict";var $linkList=document.querySelector("ul.gallery__list"),$mainImage=document.querySelector("img.gallery__large-img");$linkList.addEventListener("click",function(e){e.preventDefault();var t=e.target.closest("a.list-item__link");if(t){var i=t.href;$mainImage.setAttribute("src",i)}});
//# sourceMappingURL=js_gallery_DOM.4823ada9.js.map
