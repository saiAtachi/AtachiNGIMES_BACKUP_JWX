var responseBody = "";
var appReqFrom = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;


function insertProblemReport() {
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    var schemaName 			= viewData.schemaName;
    var cdsName 			= viewData.cdsName;
    
    var EquipmentDefectsInsertObject = XSDS.$importEntity(schemaName, cdsName+"IssuedMoldDetails", {
        MoldIssueID: {
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::IssuedMoldDetails\""
        }
    });
    var MoldHistoryObject = XSDS.$importEntity(schemaName, cdsName+"MoldHistory", {
        HistoryID: {
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::MoldHistory\""
        }
    });
    
    var assignUnassignObject = {};
    assignUnassignObject.FurnesName = viewData.FurnesName;
    assignUnassignObject.MachineName = viewData.MachineName;
    assignUnassignObject.SectionName = viewData.SectionName;
    assignUnassignObject.SectionName = viewData.SectionName;
    assignUnassignObject.ModifiedDateTime = viewData.ModifiedDateTime;
    assignUnassignObject.Activity = viewData.Activity;
    assignUnassignObject.UserID = viewData.UserID;
    assignUnassignObject.MoldStatus = viewData.MoldStatus;
    var temp_resp = 'viewData.ModifiedDateTime is' + viewData.ModifiedDateTime;
    var temp_ticketId = '';
    var temp = viewData.MoldName;
    var moldArr = temp.split(";");
    for (var i = 0; i < moldArr.length; i++) {
        var entity = EquipmentDefectsInsertObject.$find({
            MoldName: moldArr[i]
        });
        if (entity != null) {
            entity.FurnesName = viewData.FurnesName;
            entity.MachineName = viewData.MachineName;
            entity.SectionName = viewData.SectionName;
            entity.ModifiedDateTime = viewData.ModifiedDateTime;
            entity.Activity = viewData.Activity;
            entity.UserID = viewData.UserID;
            entity.MoldStatus = viewData.MoldStatus;
            entity.MoldName = moldArr[i];
            entity.$save();
            assignUnassignObject.MoldName = moldArr[i];
        } else {
            assignUnassignObject.MoldName = moldArr[i];
            var newHistoryEntity = new EquipmentDefectsInsertObject(assignUnassignObject);
            newHistoryEntity.$save();
        }
        var moldHistoryEntity = new MoldHistoryObject(assignUnassignObject);
        moldHistoryEntity.$save();
    }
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