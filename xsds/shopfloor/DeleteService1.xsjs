var responseBody = null;
var conn = $.hdb.getConnection();
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var schemaName 	= "";
var cdsName 	= "";
try {
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    schemaName = viewData.schemaName;
    cdsName = viewData.cdsName;
    var fileId = $.request.parameters.get('RecordId');
    
    RemoveData(fileId);
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}

function RemoveData(fileId) {
    var query = "delete from \""+schemaName+"\".\""+schemaName+"::"+cdsName+"TimesheetDataRecord\" where \"TimesheetRecordId\"='" + fileId + "' ";
    try {
        var st = conn.executeUpdate(query);
        conn.commit();
        if (st > 0) {
            var query1 = "update  \""+schemaName+"\".\""+schemaName+"::"+cdsName+"TimesheetDataRecord\" set \"Status\"='Deleted' where \"TimesheetRecordId\"='" + fileId + "' ";
            var updateer = conn.executeUpdate(query1);
            conn.commit();
        }
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify("Record Deleted Successfully"));
    } catch (exception) {
        responseBody = responseBody + 'Exception===>' + exception.message;
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody(responseBody);
    }
    //return respo;
}