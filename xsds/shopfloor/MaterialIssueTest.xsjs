$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

function getFirstOperation(workFlowNameValue) {
    try {
        var oWorkflowDetails = WorkflowDetailsObject.$find({
            WorkflowName: workFlowNameValue,
            SourceOperationName: "Start",
            SourceConnectType: "RightMiddle"
        });
        if (oWorkflowDetails !== null) {
            return oWorkflowDetails.TargetOperationName;
        }
    } catch (exception) {
        throw exception.message;
    }
}

function isMaterialIssued(unitNumber, workFlowNameValue, currentOperationName) {
    try {
        var firstOperationName = getFirstOperation(workFlowNameValue);
        if (currentOperationName == firstOperationName) {
            var materialIssue = WeighingObject.$query().$where(WeighingObject.BatchNo.$eq(unitNumber)).$execute();
            if (materialIssue.length > 0) {
                for (var index = 0; index < materialIssue.length; index++) {
                    if (materialIssue[index].Status == "ISSUED") continue;
                    else return false;
                }
            } else {
                return false;
            }
            return true;
        } else {
            return true;
        }
    } catch (exception) {
        throw exception.message;
    }
}
var body = $.request.body;
var viewData = JSON.parse(body.asString());
var schemaName 		= viewData.schemaName;
var cdsName 		= viewData.cdsName;
var WorkflowDetailsObject = XSDS.$importEntity(schemaName, cdsName+"WorkflowDetails");
var WeighingObject = XSDS.$importEntity(schemaName, cdsName+"Weighing");
var status = isMaterialIssued("DVP15/061", "Laptop", "Receiving");
$.response.status = $.net.http.OK;
$.response.setBody(JSON.stringify("Status=" + status));