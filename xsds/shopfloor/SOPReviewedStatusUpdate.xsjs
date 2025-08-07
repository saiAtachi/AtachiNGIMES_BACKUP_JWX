var responseBody = null;
var conn = $.hdb.getConnection();
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    RemoveData(viewData.SOPAttachmentsID, viewData.sessionUserId, viewData.schemaName, viewData.cdsName);
    $.response.status = $.net.http.CREATED;
    $.response.setBody(JSON.stringify("Result>success"));
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(viewData.SOPAttachmentsID + responseBody);
}

function RemoveData(SOPAttachmentsID, sessionUserId, schemaName, cdsName) {
    var date = new Date().toISOString();
    var query = "update \"" + schemaName + "\".\"" + schemaName + "::" + cdsName + "SOP\" set \"ReviewedBy\"='" + sessionUserId + "',\"ReviewedDate\"='" + date + "' where \"SOPAttachmentsID\"='" + SOPAttachmentsID + "'";
    try {
        conn.executeUpdate(query);
        conn.commit();
    } catch (exception) {
        responseBody = responseBody + 'Exception===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(SOPAttachmentsID + responseBody);
    }
}