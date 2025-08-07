var responseBody = "";
var schemaName = "";
var cdsName = "";


function createOrModifyWorkflowStep(keyData, oJSONEntityData) {
        if (keyData !== undefined && keyData !== null && keyData !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName+"WorkflowStep", {
                WorkflowId: {
                    $key:"\"" + schemaName + "\".\"" + schemaName + ".sequence::workflowStepId\""
                }
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                var oEntity = EntityObject.$find(keyData);
                if (oEntity === null) {
                    oEntity = new EntityObject(oJSONEntityData);
                    oEntity.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Workflow Step created for " + oJSONEntityData.SourceName));
                } else {
                    var oEntity1 = EntityObject.$get({
                        WorkflowId: oEntity.WorkflowId
                    });
                    oEntity1.SourceName = oJSONEntityData.SourceName;
                    oEntity1.WorkflowNameParam = oJSONEntityData.WorkflowNameParam;
                    oEntity1.RightMiddleReason = oJSONEntityData.RightMiddleReason;
                    oEntity1.TopCenterReason = oJSONEntityData.TopCenterReason;
                    oEntity1.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Workflow Step modified for " + oJSONEntityData.SourceName));
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name=" + EntityObject);
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Entity Key is null or empty=" + keyData);
        }
    }
function detachConnection(keyData) {
        if (keyData !== undefined && keyData !== null && keyData !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName+"WorkflowDetails", {}, {
                $schemaName: schemaName
            });
            if (EntityObject !== undefined && EntityObject !== null) {
                var oEntity = EntityObject.$get(keyData);
                if (oEntity !== null) {
                    oEntity.$discard();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Workflow Details deleted for " + keyData.SourceOperationName));
                } else {
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Workflow Details not exist for " + keyData.SourceOperationName));
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name=" + EntityObject);
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Entity Key is null or empty=" + keyData);
        }
    }
function detachCanvesObject(keyData) {
        if (keyData !== undefined && keyData !== null && keyData !== "") {
            var EntityObject = XSDS.$importEntity(schemaName, cdsName+"WorkflowDetails", {}, {
                $schemaName: schemaName
            });
            var sourceEntity = EntityObject.$findAll({
                WorkflowName: keyData.WorkflowName,
                SourceOperationName: keyData.SourceOperationName
            });
            if (sourceEntity !== null && sourceEntity.length > 0) {
                for (var index = 0; index < sourceEntity.length; index++) sourceEntity[index].$discard();
                responseBody = "Source Links Deleted for " + keyData.SourceOperationName;
            } else {
                responseBody = "Source Link Not Avaliable for " + keyData.SourceOperationName;
            }
            var targetEntity = EntityObject.$findAll({
                WorkflowName: keyData.WorkflowName,
                TargetOperationName: keyData.TargetOperationName
            });
            if (targetEntity !== null && targetEntity.length > 0) {
                for (var index = 0; index < targetEntity.length; index++) targetEntity[index].$discard();
                responseBody = responseBody + ",Target Links Deleted for " + keyData.TargetOperationName;
            } else {
                responseBody = responseBody + ",Target Link Not Avaliable for " + keyData.TargetOperationName;
            }
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify(responseBody));
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Entity Key is null or empty=" + keyData);
        }
    }
function saveObjectXYCoordinates(keyData, oJSONEntityData) {
    if (keyData !== undefined && keyData !== null && keyData !== "") {
        var EntityObject = XSDS.$importEntity(schemaName, cdsName+"WorkflowDetails", {}, {
            $schemaName: schemaName
        });
        if (EntityObject !== undefined && EntityObject !== null) {
            var oEntity = EntityObject.$find(keyData);
            if (oEntity === null) {
                oJSONEntityData.TargetOperationName = "DummyEndNode";
                oEntity = new EntityObject(oJSONEntityData);
                oEntity.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("Workflow Step XY Coordinates created for " + oJSONEntityData.SourceOperationName));
            } else {
                oEntity.SourceYPosition = oJSONEntityData.SourceYPosition;
                oEntity.SourceXPosition = oJSONEntityData.SourceXPosition;
                oEntity.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("Workflow Step XY Coordinates modified for " + oJSONEntityData.SourceOperationName));
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name=" + EntityObject);
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Entity Key is null or empty=" + keyData);
    }
}
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var action = viewData.Action;
        var oJSONEntityData = viewData.JSONEntityData;
        var keyData = viewData.KeyData;
         schemaName = viewData.schemaName;
         cdsName = viewData.cdsName;
        for (var key in oJSONEntityData) {
            if (oJSONEntityData[key] instanceof Object) {
                var EntityObject1 = XSDS.$importEntity(schemaName, cdsName + oJSONEntityData[key].SubEntity, {}, {
                    $schemaName: schemaName
                });
                var oEntity1 = EntityObject1.$get(oJSONEntityData[key].Key);
                oJSONEntityData[key] = oEntity1;
            }
        }
        switch (action) {
            case "createOrModifyWorkflowStep":
                createOrModifyWorkflowStep(keyData, oJSONEntityData);
                break;
            case "detachConnection":
                detachConnection(keyData);
                break;
            case "detachCanvesObject":
                detachCanvesObject(keyData);
                break;
            case "saveObjectXYCoordinates":
                saveObjectXYCoordinates(keyData, oJSONEntityData);
                break;
            default:
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Action Name=" + action);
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