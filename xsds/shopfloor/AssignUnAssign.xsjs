var responseBody = "";
var appReqFrom = "";
var MoldNumberObject = "";
var MoldNumberRepairObject = "";
var MoldObject = "";
var MoldHistoryObject = "";
var schemaName = "";
var cdsName = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

function manageMolds() {
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    var historyObject = {};
    historyObject.FurnesName = viewData.FurnesName;
    historyObject.MachineName = viewData.MachineName;
    historyObject.SectionName = viewData.SectionName;
    historyObject.SectionName = viewData.SectionName;
    historyObject.ModifiedDateTime = viewData.ModifiedDateTime;
    historyObject.Activity = viewData.Activity;
    historyObject.UserID = viewData.UserID;
    historyObject.Comments = viewData.Comments;
    historyObject.BatchNumber = viewData.BatchNumber;
    var temp_ticketId = '';
    var temp = viewData.MoldName;
    var moldArr = temp.split(";");
    var moldObjValues = {};
    for (var i = 0; i < moldArr.length; i++) {
        if (historyObject.Activity == 'Assigned') {
            moldObjValues.FurnesName = historyObject.FurnesName;
            moldObjValues.MachineName = historyObject.MachineName;
            moldObjValues.SectionName = historyObject.SectionName;
            moldObjValues.MoldName = moldArr[i];
            moldObjValues.MoldStatus = historyObject.Activity;
            moldObjValues.Activity = historyObject.Activity;
            moldObjValues.UserID = historyObject.UserID;
            moldObjValues.BatchNumber = historyObject.BatchNumber;
            moldObjValues.ModifiedDateTime = historyObject.ModifiedDateTime;
            var newmoldObjValues = new MoldObject(moldObjValues);
            newmoldObjValues.$save();
            var moldnumberObjValues = MoldNumberObject.$find({
                MoldNumber: moldArr[i],
                LOTNumber: historyObject.BatchNumber
            });
            moldnumberObjValues.MoldStatus = historyObject.Activity;
            moldnumberObjValues.$save();
        } else if (historyObject.Activity == 'UnAssign') {
            var moldObjupdateValues = MoldObject.$find({
                MoldName: moldArr[i]
            })
            moldObjupdateValues.MoldStatus = historyObject.Activity;
            moldObjupdateValues.$save();
            var moldnumberupdateObjValues = MoldNumberObject.$find({
                MoldNumber: moldArr[i],
                LOTNumber: historyObject.BatchNumber
            });
            moldnumberupdateObjValues.MoldStatus = historyObject.Activity;
            moldnumberupdateObjValues.$save();
        } else if (historyObject.Activity == 'Move-To-Store') {
            var moldObjRepairValues = MoldObject.$find({
                MoldName: moldArr[i]
            })
            moldObjRepairValues.MoldStatus = historyObject.Activity;
            moldObjRepairValues.$save();
            var moldnumberupdateRepairObjValues = MoldNumberObject.$find({
                MoldNumber: moldArr[i]
            }); 
            moldnumberupdateRepairObjValues.MoldStatus = historyObject.Activity;
            moldnumberupdateRepairObjValues.$save();
            var moldnumberStatusupdateObjValues = MoldNumberRepairObject.$find({
                MoldNumber: moldArr[i]
            });
            moldnumberStatusupdateObjValues.Status = 'Reddy-To-Received';
            moldnumberStatusupdateObjValues.$save();
        }
        historyObject.FurnesName = moldObjValues.FurnesName;
        historyObject.MachineName = moldObjValues.MachineName;
        historyObject.SectionName = moldObjValues.SectionName;
        historyObject.ModifiedDateTime = moldObjValues.ModifiedDateTime;
        historyObject.Activity = moldObjValues.Activity;
        historyObject.MoldName = moldArr[i];
        historyObject.MoldStatus = historyObject.Activity;
        historyObject.Comments = viewData.Comments;
        var newHistoryEntity = new MoldHistoryObject(historyObject);
        newHistoryEntity.$save();
    }
    $.response.setBody(responseBody);
}
try {
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    schemaName = viewData.schemaName;
    cdsName = viewData.cdsName;
    var responseMsg = 'responseMsg';
    var btnClickd = 'submitProblem';
    MoldNumberObject = XSDS.$importEntity(schemaName, cdsName + "MoldInventoryHistory", {}, {
        $schemaName: schemaName
    });
    MoldNumberRepairObject = XSDS.$importEntity(schemaName, cdsName + "MoldNumbers", {}, {
        $schemaName: schemaName
    });
    MoldObject = XSDS.$importEntity(schemaName, cdsName + "IssuedMoldDetails", {
        MoldIssueID: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::IssuedMoldDetails\""
        }
    });
    MoldHistoryObject = XSDS.$importEntity(schemaName, cdsName + "MoldHistory", {
        HistoryID: {
            $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::MoldHistory\""
        }
    });
    if (btnClickd !== undefined && btnClickd != null) {
        switch (btnClickd) {
            case "submitProblem":
                manageMolds();
                $.response.setBody("YYYYYYYYYYYYYY");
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