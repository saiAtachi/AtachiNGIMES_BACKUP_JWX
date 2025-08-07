var responseBody = null;
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
//var EntityObject = XSDS.$importEntity("NGIMESMaster","CDSNGIMESMaster.EquipmentMaintenanceLog");
var schemaName = "";
var cdsName = "";

function getNextKey(sequenceName) {
    try {
        var conn = $.db.getConnection();
        conn.prepareStatement("SET SCHEMA \"" + schemaName + "\"").execute();
        var pstmt = null;
        pstmt = conn.prepareStatement('SELECT \"' + schemaName + '\".\"' + schemaName + '.sequence::' + sequenceName + '\".NEXTVAL from Dummy');
        var keyValue = '';
        var rs = null;
        if (pstmt != null) {
            rs = pstmt.executeQuery();
            if (rs.next()) {
                keyValue = rs.getInteger(1);
            }
        } else {
            keyValue = 0;
        }
        rs.close();
        pstmt.close();
        return keyValue;
    } catch (exception) {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Exception while getting sequence =" + sequenceName + "Exception is " + exception.message);
    }
}
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var json = viewData.EntityObject;
        schemaName = viewData.schemaName;
        cdsName = viewData.cdsName;
        var EntityObject = XSDS.$importEntity(schemaName, cdsName + "DocumentHistory", {
            DocumentHistoryId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::DocumentHistoryID\""
            }
        });
        if (EntityObject !== undefined && EntityObject !== null) {
            json.DocumentHistoryId = getNextKey("DocumentHistoryID");
            json.DateandTime = new Date();
            var oEntity = new EntityObject(json);
            oEntity.$save();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("Data insertion success.", +EntityObject));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Invalid Entity Name=");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}