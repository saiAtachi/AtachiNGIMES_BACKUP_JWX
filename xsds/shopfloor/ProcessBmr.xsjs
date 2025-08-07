try {
    $.import("sap.hana.xs.libs.dbutils", "xsds");
    var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
   
    
    
    var body = $.request.body;
    var viewData = JSON.parse(body.asString());
    var schemaName  = viewData.schemaName;
    var cdsName     = viewData.cdsName;
    
    var MESSAGES = $.import(""+schemaName+".xsds.shopfloor", "messages");
    var WeighingObject = XSDS.$importEntity(schemaName, cdsName+"Weighing");
    var WorkflowDetailsObject = XSDS.$importEntity(schemaName, cdsName+"WorkflowDetails", {}, {
        $schemaName: schemaName
    });
    var messageOut = '';
    var aCmd = $.request.parameters.get('cmd');
    switch (aCmd) {
       
        case "startBmr":
            var flag = true;
            var currentOperationNameValue = $.request.parameters.get('currentOperationName');
            var workFlowNameValue = $.request.parameters.get('workFlowName');
            var unitStartFlag = $.request.parameters.get('Unit_Start_Allowed_Before_Part_Issue');
            if (unitStartFlag == 'true') {
                var status = isMaterialIssued(UnitNumber, workFlowNameValue, currentOperationNameValue);
                if (!status) flag = false;
            }
            if (flag) {} else {
                throw new SystemException("Unit start failed due incomplete part issue");
            }
            break;
        default:
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody('Invalid Command');
    }
} catch (exception) {
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(messageOut + "Exception in StandaredActions =" + exception.message);
} finally {}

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

function SystemException(value) {
    this.value = value;
    this.message = value;
    this.toString = function() {
        return this.value + this.message;
    };
}