var responseBody = '';
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var mailData = null;
    var toAddress = null;
    var subject = null;
    var body = $.request.body;
    $.trace.debug(" before request path: 12345" + body + " subject: " + subject + " toAddress: " + toAddress);
    if (body !== undefined) {
        mailData = JSON.parse(body.asString());
        $.trace.debug("request path: 12345" + body + " subject: " + subject + " toAddress: " + toAddress);
        toAddress = mailData.ToAddress;
        subject = mailData.Subject;
        body = mailData.Body;
        var mail = new $.net.Mail({
            sender: {
                address: "NGIMES@ATACHISYSTEMS.COM"
            },
            to: toAddress,
            subject: subject,
            parts: [new $.net.Mail.Part({
                type: $.net.Mail.Part.TYPE_TEXT,
                text: body,
                contentType: "text/plain"
            })]
        });
        var returnValue = mail.send();
        responseBody = "MessageId = " + returnValue.messageId + ", final reply = " + returnValue.finalReply;
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify(responseBody));
    }
} catch (exception) {
    responseBody = responseBody + 'Coming values mailData: ' + mailData + ' toAddress: ' + toAddress + ' subject: ' + subject + 'body: ' + body + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}