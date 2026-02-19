var msg = 'Hello World';
console.log(msg);

/*if (typeof window !== 'undefined' && typeof window.open === 'function') {
	var w = window.open('', 'helloPopup', 'width=360,height=200');
	if (w) {
		w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Hello</title></head><body style="display:flex;align-items:center;justify-content:center;height:100vh;margin:0;font-family:Arial, sans-serif;"><div style="text-align:center;"><h2>' + msg + '</h2><button onclick="window.close()" style="margin-top:12px;padding:6px 10px">Close</button></div></body></html>');
		w.document.close();
	} else {
		console.log('Popup blocked — please allow popups in your browser.');
	}
} else {
	// Running under Node.js — open default browser with a data URL
	try {
		var child_process = require('child_process');
		var content = '<!doctype html><html><head><meta charset="utf-8"><title>Hello</title></head><body style="display:flex;align-items:center;justify-content:center;height:100vh;margin:0;font-family:Arial, sans-serif;"><h2>' + msg + '</h2></body></html>';
		var data = 'data:text/html,' + encodeURIComponent(content);
		var cmd = 'start "" "' + data + '"';
		child_process.exec(cmd, function(err) {
			if (err) {
				console.error('Failed to open browser:', err);
				console.log(msg);
			}
		});
	} catch (e) {
		console.log(msg);
	}
}
*/