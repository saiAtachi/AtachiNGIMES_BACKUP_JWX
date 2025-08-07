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
// creating entity objects.
var responseBody = "";
var schemaName = "";
var cdsName = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        schemaName = viewData.schemaName;
        cdsName = viewData.cdsName;
        var Timessheetobject = XSDS.$importEntity(schemaName, cdsName + "TimesheetData", {
            TimesheetsId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::TimeSheetsId2\""
            }
        });
        var oJSONEntityData = viewData.JSONEntityData;
        switch (viewData.cmd) {
            case "CreateTimesheet":
                for (var key in oJSONEntityData) {
                    responseBody = responseBody + "1";
                    if (oJSONEntityData[key] instanceof Object) {
                        responseBody = responseBody + "2" + oJSONEntityData[key];
                        var EntityObject1 = XSDS.$importEntity(schemaName, cdsName + oJSONEntityData[key].SubEntity, {}, {
                            $schemaName: schemaName
                        });
                        var oEntity1 = EntityObject1.$get(oJSONEntityData[key].Key);
                        oJSONEntityData[key] = oEntity1;
                    }
                }
                var oEntity = new Timessheetobject(oJSONEntityData);
                oEntity.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(oEntity.TimesheetsId));
                break;
            case "SubmitTimesheet":
                var objectEntity = Timessheetobject.$query().$where(Timessheetobject.TimesheetsId.$eq(oJSONEntityData.TimesheetsId)).$execute();
                responseBody = responseBody + JSON.stringify(objectEntity);
                if (objectEntity.length > 0 && objectEntity[0] !== undefined) {
                    responseBody = responseBody + objectEntity[0].TimeSheetsId;
                    var oEntity = Timessheetobject.$get({
                        TimesheetsId: oJSONEntityData.TimesheetsId
                    });
                    oEntity.Status = oJSONEntityData.Status;
                    //oEntity.ProjectName=oJSONEntityData.ProjectName;
                    oEntity.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify(oEntity.TimesheetsId));
                }
                break;
            case "ApproveWOAH":
                var objectEntity = Timessheetobject.$query().$where(Timessheetobject.TimesheetId.$eq(oJSONEntityData.TimesheetsId)).$execute();
                responseBody = responseBody + JSON.stringify(objectEntity);
                if (objectEntity.length > 0 && objectEntity[0] !== undefined) {
                    responseBody = responseBody + objectEntity[0].TimesheetsId;
                    var oEntity = Timessheetobject.$get({
                        TimesheetId: objectEntity[0].TimesheetsId
                    });
                    oEntity = oJSONEntityData;
                    oEntity.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify(oEntity.TimesheetId));
                } else {
                    var object = new Timessheetobject(oJSONEntityData);
                    object.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify(object.TimesheetId));
                }
                break;
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + ' [' + exception.message + ']';
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}