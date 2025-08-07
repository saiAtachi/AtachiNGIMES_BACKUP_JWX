var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    var schemaName = viewData.schemaName;
    var cdsName = viewData.cdsName;
    
    var responseMsg = 'responseMsg';
    var conn = $.hdb.getConnection();
    //sessnUserId = "'"+sessnUserId+"'";
    var query = 'select * from  "'+schemaName+'"."'+schemaName+'::'+cdsName+'TempAttachments" where "SessionUserId"=' + sessnUserId;
    var rs = conn.executeQuery(query);
    var bodyAtt = [];
    for (var i = 0; i < rs.length; i++) {
        bodyAtt[i] = rs[i];
    }
    $.response.status = $.net.http.CREATED;
    $.response.setBody(JSON.stringify(body));
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}