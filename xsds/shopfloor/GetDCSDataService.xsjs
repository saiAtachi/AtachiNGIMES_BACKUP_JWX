// this function is use to create and delete DCS attributes.
var responseBody = "";

try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var schemaName 		= viewData.schemaName;
        var cdsName 		= viewData.cdsName;
        $.import("sap.hana.xs.libs.dbutils", "xsds");
        var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
        var PREVENTION = $.import(schemaName+".xsds.shopfloor", "DeleteAndModifyPreventionForDesignerObjects");
        var dcsName = viewData.EntityName;
        var equipmentName = viewData.EquipmentName;
        var EntityObject = XSDS.$defineEntity("UDATemp." + dcsName, "\""+schemaName+"\"." + "\"UDA." + dcsName + "\"", {
        });
        var DCSObject = XSDS.$importEntity(schemaName, cdsName+"DataCollectionSet", {}, {
            $schemaName: schemaName
        });
        switch (viewData.Cmd) {
            case "GET_ALL":
                var conn1 = $.hdb.getConnection();
                var query = 'SELECT * FROM "'+schemaName+'"."UDA.' + dcsName + '"' + 'WHERE "Axis" = ?';
                var rs1 = conn1.executeQuery(query1, viewData.Axis);
                var body1 = [];
                for (var index = 0; index < rs1.length; index++) {
                    body1[index] = rs1[index];
                }
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(body1));
                break;
            default:
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("Invalid Cmd"));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter " + JSON.stringify(body));
    }
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {
    /*
     * pstmt.close(); conn.close();
     */
}