document.addEventListener('DOMContentLoaded', function(){
	// Download buttons handler
	document.querySelectorAll('.download-btn').forEach(function(btn){
		btn.addEventListener('click', function(){
			const url = btn.getAttribute('data-url');
			if(!url || url === '#'){
				alert('لا يوجد ملف حقيقي للتحميل. ضع رابط الملف في السمة data-url.');
				return;
			}
			const a = document.createElement('a');
			a.href = url;
			a.download = '';
			document.body.appendChild(a);
			a.click();
			a.remove();
		});
	});
});

