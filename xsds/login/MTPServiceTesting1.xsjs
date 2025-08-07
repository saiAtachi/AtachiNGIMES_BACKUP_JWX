var responseBody = '';
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var mail = new $.net.Mail({
        sender: {
            address: "varumugam@atachisystems.com"
        },
        to: [{
            address: "balaji@atachisystems.com"
        }],
        subject: "XSJS Email Test",
        parts: [new $.net.Mail.Part({
            type: $.net.Mail.Part.TYPE_TEXT,
            text: "The body of the mail.",
            contentType: "text/plain"
        })]
    });
    var returnValue = mail.send();
    var response = "MessageId = " + returnValue.messageId + ", final reply = " + returnValue.finalReply;
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}