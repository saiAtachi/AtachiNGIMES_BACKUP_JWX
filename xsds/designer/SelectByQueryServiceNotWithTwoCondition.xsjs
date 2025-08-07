$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var conn = $.hdb.getConnection();
        if ("ProcessDataSet" === viewData.EntityName) {
            var query = 'select "PdsName" from '+schemaName+'.'+schemaName+'::'+cdsName+'ProcessDataSet" WHERE "PdsName" not in(?,?) order by "PdsName"';
            var rs = conn.executeQuery(query, viewData.DropBox1, viewData.DropBox2);
        }
        if ("LineClearanceCheck" === viewData.EntityName) {
            var query = 'select "LccName" from '+schemaName+'.'+schemaName+'::'+cdsName+'.LineClearanceCheck" WHERE "LccName" not in(?,?) order by "LccName"';
            var rs = conn.executeQuery(query, viewData.DropBox1, viewData.DropBox2);
        }
        if ("YCR" === viewData.EntityName) {
            var query = 'select "YcrName" from '+schemaName+'.'+schemaName+'::'+cdsName+'.YCR" WHERE "YcrName" not in(?,?) order by "YcrName"';
            var rs = conn.executeQuery(query, viewData.DropBox1, viewData.DropBox2);
        }
        var body = [];
        for (var i = 0; i < rs.length; i++) {
            body[i] = rs[i];
        }
        $.response.status = $.net.http.CREATED;
        $.response.setBody(JSON.stringify(body));
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}