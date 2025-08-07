var responseBody = null;
var schemaName = "";
var cdsName    = "";
var BmrObject="";
var BmrItemObject="";
var WorkflowStepObject="";

$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        
        schemaName = viewData.schemaName;
        cdsName    = viewData.cdsName;
        
         BmrObject = XSDS.$importEntity(schemaName, cdsName+"Bmr");
         BmrItemObject = XSDS.$importEntity(schemaName, cdsName+"BmrItem");
         WorkflowStepObject = XSDS.$importEntity(schemaName, cdsName+"WorkflowStep");
        
        var oJSONEntityData = viewData.JSONEntityData;
        if (BmrObject !== undefined && BmrObject !== null) {
            var bmrObject = BmrObject.$find({
                BmrName: viewData.BmrName
            });
            if (BmrItemObject !== undefined && BmrItemObject !== null) {
                var bmrItemObject = BmrItemObject.$findAll({
                    BmrName: {
                        BmrName: viewData.BmrName
                    },
                    BmrItemName: {
                        $ne: viewData.BmrItemName
                    }
                });
                if (bmrItemObject != null) {
                    var arr = [];
                    for (var i = 0; i < bmrItemObject.length; i++) arr[arr.length] = bmrItemObject[i].OperationName;
                    if (WorkflowStepObject != null) {
                        var oEntityQuery = WorkflowStepObject.$query();
                        var conObj = null;
                        oEntityQuery = oEntityQuery.$project({
                            SourceName: true
                        });
                        for (var index = 0; index < arr.length; index++) {
                            if (conObj === null) {
                                conObj = WorkflowStepObject.$field("SourceName").$eq(arr[index]).$not();
                            } else {
                                conObj = conObj.$and(WorkflowStepObject.$field("SourceName").$eq(arr[index]).$not());
                            }
                        }
                        if (arr.length > 0) conObj = conObj.$and(WorkflowStepObject.$field("WorkflowNameParam.WorkflowName").$eq(bmrObject.WorkFlowName));
                        else conObj = WorkflowStepObject.$field("WorkflowNameParam.WorkflowName").$eq(bmrObject.WorkFlowName);
                        oEntityQuery = oEntityQuery.$where(conObj);
                        var oEntity = oEntityQuery.$distinct().$execute();
                        if (oEntity === {}) {
                            $.response.status = $.net.http.OK;
                            $.response.setBody(JSON.stringify({}));
                        } else {
                            $.response.status = $.net.http.OK;
                            $.response.setBody(JSON.stringify(oEntity));
                        }
                    }
                } else {}
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody(JSON.stringify("Invalid Entity Name=" + PartMasterObject));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("JSON Input format error or invalid input parameter ");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}