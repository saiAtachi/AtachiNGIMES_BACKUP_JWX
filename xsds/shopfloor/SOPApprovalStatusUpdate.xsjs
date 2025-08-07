var responseBody = null;
var conn = $.hdb.getConnection();
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    UpdateData(viewData.PrntReqID, viewData.schemaName, viewData.cdsName);
    $.response.status = $.net.http.CREATED;
    $.response.setBody(JSON.stringify("Result>success"));
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(viewData.PrntReqID + responseBody);
}

function UpdateData(printRequestId, schemaName, cdsName) {
    var query = "update \"" + schemaName + "\".\"" + schemaName + "::" + cdsName + "SOPPrintRequest\" set \"PrintApprovalStatus\"='Print Approved' where \"PrintReqD\"='" + printRequestId + "'";
    try {
        conn.executeUpdate(query);
        conn.commit();
    } catch (exception) {
        responseBody = responseBody + 'Exception===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(printRequestId + responseBody);
    }
}