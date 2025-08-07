var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var workFlow = viewData.workFlow;
        var workFlowStep = viewData.workFlowStep;
        var schemaName = viewData.schemaName;
        var cdsName = viewData.cdsName;
        var LotsContentObject = XSDS.$importEntity(schemaName, cdsName + "LotContents", {}, {
            $schemaName: schemaName
        });
        var UnitObject = XSDS.$importEntity(schemaName, cdsName + "Unit", {
            UnitKey: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::UnitId\""
            }
        });
        var RuntimeUnitObject = XSDS.$importEntity(schemaName, cdsName + "RuntimeUnitStatus");
        var UnitHistoryObject = XSDS.$importEntity(schemaName, cdsName + "UnitHistory");
        var LotSerializationHistoryObject = XSDS.$importEntity(schemaName, cdsName + "LotSerializationHistory", {
            SequenceId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::SeializationLotsequence\""
            }
        });
        var LotSerializationStatusObject = XSDS.$importEntity(schemaName, cdsName + "LotSerializationStatus", {
            SequenceId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::SeializationLotsequencestatus\""
            }
        });
        var ChildLotNumber_Value = viewData.ChildLotNumber_Value;
        var UnitStatus = RuntimeUnitObject.$find({
            UnitKey: {
                UnitNumber: ChildLotNumber_Value
            }
        });
        if (UnitStatus != undefined && UnitStatus != null) {
            UnitStatus.CurrentOperationName = workFlowStep;
            UnitStatus.WorkFlowName = workFlow;
            UnitStatus.$save();
            var UnitObject = UnitHistoryObject.$find({
                UnitKey: {
                    UnitNumber: ChildLotNumber_Value
                }
            });
            UnitObject.CurrentOperationName = workFlowStep;
            UnitObject.WorkFlowName = workFlow;
            UnitObject.$save();
            $.response.status = $.net.http.OK;
            $.response.setBody(JSON.stringify("Lots Inherited With With WorkFlow:" + workFlow + "," + "WorkFlowStep:" + workFlowStep));
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Very ");
        }
        
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}