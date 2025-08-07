var responseBody = "";
var appReqFrom = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

function insertProblemReport() {
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    var schemaName = viewData.schemaName;
    var cdsName = viewData.cdsName;
    var euipmentID = viewData.euipmentID;
    var reasonCdName = viewData.reasonCodeName;
    var ReasonCodesDesc = viewData.ReasonCodesDescription;
    var sessnUserId = viewData.sessionUserId;
    var temp_resp = '';
    var temp_ticketId = '';
    var EquipmentDefectsInsertObject = XSDS.$importEntity(schemaName, cdsName + "EquipmentDefects", {
        LogID: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::EquipmentDefectsLogId\""
        }
    });
    var equipInsertObject = {};
    equipInsertObject.EquipmentName = euipmentID;
    equipInsertObject.ReasonCodeName = reasonCdName;
    equipInsertObject.ReasonCodeDesc = ReasonCodesDesc;
    equipInsertObject.ApplicationUserID = sessnUserId;
    equipInsertObject.OpenTime = new Date();
    equipInsertObject.Status = 'Open';
    var newHistoryEntity = new EquipmentDefectsInsertObject(equipInsertObject);
    newHistoryEntity.$save();
    $.response.setBody(temp_resp);
}
try {
    var body = $.request.body;
    var responseMsg = 'responseMsg';
    var btnClickd = 'submitProblem';
    responseMsg = responseMsg + "responseMsg1: ";
    $.response.setBody(responseMsg);
    if (btnClickd !== undefined && btnClickd != null) {
        switch (btnClickd) {
            case "submitProblem":
                insertProblemReport();
                break;
            default:
                $.respons.status = $.net.http.BAD_REQUEST;
                $.response.setBody('Invalid Command');
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter " + responseBody);
    }
} catch (exception) {
    responseBody = responseBody + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}