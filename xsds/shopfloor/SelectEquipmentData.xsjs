$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var conn = $.hdb.getConnection();
        var query = "select \"EquipmentName\",\"ReasonCodeName\",\"ReasonCodeDesc\",count(\"ReasonCodeName\") as RCcnt ,\"ApplicationUserID\"  from \"" + viewData.schemaName + "\".\"" + viewData.schemaName + "::" + viewData.cdsName + "EquipmentDefects\" where \"Status\" = 'Open'group by \"EquipmentName\",\"ReasonCodeName\",\"ApplicationUserID\",\"ReasonCodeDesc\"";
        var rs = conn.executeQuery(query);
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