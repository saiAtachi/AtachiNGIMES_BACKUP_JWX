
var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {
	
	var mail = new $.net.Mail({  
	    sender: {address: "mrameshmahendran@atachisystems.com"},  
	    to: [{ address: "mrameshmahendran@gmail.com"}],  
	    subject: "XSJS Email Test",  
	    parts: [ new $.net.Mail.Part({  
	        type: $.net.Mail.Part.TYPE_TEXT,  
	        text: "The body of the mail.",  
	        contentType: "text/plain"  
	    })]  
	});  
	var returnValue = mail.send();  
	var response = "MessageId = " + returnValue.messageId + ", final reply = " + returnValue.finalReply;  
	$.response.status = $.net.http.OK;
	$.response.setBody(JSON.stringify(response));
	
} catch (exception) {
	responseBody = responseBody + 'Exception===>' + exception.message;
	$.response.status = $.net.http.BAD_REQUEST;
	$.response.setBody(responseBody);

}


