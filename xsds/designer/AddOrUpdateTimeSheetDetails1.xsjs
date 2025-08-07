function getNextKey(sequenceName) {
    try {
        var conn = $.db.getConnection();
        conn.prepareStatement("SET SCHEMA \""+schemaName+"\"").execute();
        var pstmt = null;
        pstmt = conn.prepareStatement('SELECT \"'+schemaName+'\".\"'+schemaName+'.sequence::' + sequenceName + '\".NEXTVAL from Dummy');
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

function compareJSONObjects(obj1, obj2) {
    var result = "";
    for (var key1 in obj1) {
        for (var key2 in obj2) {
            if (key1 === key2) {
                // result = result+"["+key1+","+key2+"]";
                if (obj2[key2] != obj1[key1]) result = " [" + result + key1 + ' modified from ' + obj2[key2] + ' to ' + obj1[key1] + ', ';
            }
        }
    }
    if (result == "") {
        return result;
    } else {
        return result + " ] ";
    }
}

function getEntityKey(obj1) {
    var result = "";
    for (var key in obj1) {
        if (result === "") result = result + obj1[key];
        else result = result + "__" + obj1[key];
    }
    return result;
}

function logModelTransaction(actionName, changeDesc, entityName, entityKey, sessionUser) {
    var oJSONTranData = {};
    oJSONTranData.MethodName = actionName;
    oJSONTranData.TransactionName = actionName;
    oJSONTranData.TransactionTime = new Date();
    oJSONTranData.InputParameters = body.asString();
    oJSONTranData.ChangedBy = sessionUser;
    oJSONTranData.ChangeDescription = changeDesc;
    oJSONTranData.EntityName = entityName;
    oJSONTranData.EntityKey = getEntityKey(entityKey);
    var ModelTransaction = XSDS.$importEntity(schemaName, cdsName+"ModelTransaction", {
        TransactionId: {
            $key: "\""+schemaName+"\".\""+schemaName+".sequence::modelTransactionId\""
        }
    });
    var modelTransObject = new ModelTransaction(oJSONTranData);
    modelTransObject.$save();
    return modelTransObject;
}
var responseBody = "";
var schemaName="";
var cdsName="";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var body = $.request.body;
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var sEntityName = viewData.EntityName;
        var Id = viewData.Id;
        var json = viewData.JSONEntity;
        var oJSONEntityData = viewData.JSONEntityData;
        var keyData = viewData.KeyData;
        var sessionUser = viewData.SessionUser;
        var EntityObject = {};
        var HistoryObject = {};
        var partFlag = true;
        var PartObj = null;
        
        schemaName = viewData.schemaName;
        cdsName    = viewData.cdsName;
        
        responseBody = responseBody + sEntityName;
        for (var key in oJSONEntityData) {
            responseBody = responseBody + "1";
            if (oJSONEntityData[key] instanceof Object) {
                responseBody = responseBody + "2" + oJSONEntityData[key];
                if (oJSONEntityData[key].SubEntity == "TimesheetData") {
                    var EntityObject2 = XSDS.$importEntity(schemaName, cdsName + oJSONEntityData[key].SubEntity, {}, {
                        $schemaName: schemaName
                    });
                    var oEntity2 = EntityObject2.$get(oJSONEntityData[key].Key);
                    oJSONEntityData[key] = oEntity2;
                } else {
                    var EntityObject1 = XSDS.$importEntity(schemaName, cdsName + oJSONEntityData[key].SubEntity, {}, {
                        $schemaName: schemaName
                    });
                    var oEntity1 = EntityObject1.$get(oJSONEntityData[key].Key);
                    oJSONEntityData[key] = oEntity1;
                }
            }
        }
        if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
            EntityObject = XSDS.$importEntity(schemaName, cdsName+"TimesheetDataRecord", {
                TimesheetRecordId: {
                    $key: "\""+schemaName+"\".\""+schemaName+"sequence::TimesheetDataRecord1\""
                }
            });
            HistoryObject = XSDS.$importEntity(schemaName, cdsName+"TimesheetHistory", {
                TimesheetHistory: {
                    $key: "\""+schemaName+"\".\""+schemaName+".sequence::TimesheetHistory1\""
                }
            });
   
            if (EntityObject !== undefined && EntityObject !== null) {
                responseBody = responseBody + "5";
                var oEntity = EntityObject.$get(keyData);
                responseBody = responseBody + "5";
                var oEntityCompare = oEntity;
                if (oEntity !== null) {
                    if (oEntity.ModificationAllowed !== "FALSE") {
                        var changes = compareJSONObjects(oJSONEntityData, oEntityCompare);
                        if (changes !== "") {
                            oEntity.TaskName = oJSONEntityData.TaskName;
                            oEntity.TaskDescription = oJSONEntityData.TaskDescription;
                            oEntity.TimesheetDate = oJSONEntityData.TimesheetDate;
                            oEntity.fromTime = oJSONEntityData.fromTime;
                            oEntity.ToTime = oJSONEntityData.ToTime;
                            oEntity.TimesheetId = oJSONEntityData.TimesheetId;
                            oEntity.EmployeeName = oJSONEntityData.EmployeeName;
                            oEntity.ProjectName = oJSONEntityData.ProjectName;
                            oEntity.BillableHours = oJSONEntityData.BillableHours;
                            oEntity.NonBillableHours = oJSONEntityData.NonBillableHours;
                            oEntity.Status = oJSONEntityData.Status;
                            oEntity.Comments = oJSONEntityData.Comments;
                         
                            var oModelTran = logModelTransaction("UPDATE", changes, sEntityName, keyData, sessionUser);
                            oJSONEntityData.ModelTransactions = oModelTran;
                            oEntity.$save();
                            var historyobject = new HistoryObject(json);
                            historyobject.$save();
                            if (oJSONEntityData.Status == "WAITING FOR APPROVAL") {
                                var TimeSheetData = EntityObject2.$get({
                                    TimesheetsId: Id
                                });
                                TimeSheetData.Status = "WAITING FOR APPROVAL";
                                TimeSheetData.$save();
                            }
                            if (oJSONEntityData.Status == "APPROVED") {
                                var conn = $.hdb.getConnection();
                                var query = 'select * from "'+schemaName+'"."'+schemaName+'::'+cdsName+'"TimesheetDataRecord" where "TimesheetId.TimesheetsId"=? and ("Status"=? or "Status"=? or "Status"=?)';
                                var rs = conn.executeQuery(query, Id, "WAITING FOR APPROVAL", "Created", "REQUEST FOR CHANGES");
                                if (rs.length == 0) {
                                    var TimeSheetData = EntityObject2.$get({
                                        TimesheetsId: Id
                                    });
                                    TimeSheetData.Status = "APPROVED";
                                    TimeSheetData.$save();
                                }
                            }
                            $.response.status = $.net.http.CREATED;
                            $.response.setBody(JSON.stringify("Timesheet Modified and Saved Successfully==> " + getEntityKey(keyData)
                                /* + changes */
                            ));
                        } else {
                            $.response.status = $.net.http.CREATED;
                            $.response.setBody(JSON.stringify("No Changes to Modifiy==> " + getEntityKey(keyData)
                              
                            ));
                        }
                    } else {
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("This Object used in Shopfloor and Modification Restricted.==> " + getEntityKey(keyData)
                           
                        ));
                    }
                } else {
                    var oModelTran = logModelTransaction("CREATE", "", sEntityName, keyData, sessionUser);
                    responseBody = responseBody + oModelTran;
                    oJSONEntityData.ModelTransactions = oModelTran;
                
                    var oEntity = {};
                    oEntity = new EntityObject(oJSONEntityData);
                    oEntity.$save();
                    responseBody = responseBody + "5asdagsvdgvdsgv";
                 
                    json.TimesheetRecordId = oEntity.TimesheetRecordId;
                    var historyobject = new HistoryObject(json);
                    historyobject.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Timesheet Created Successfully==> " + oEntity.TimesheetRecordId));
                }
            } else {
                $.response.status = $.net.http.BAD_REQUEST;
                $.response.setBody("Invalid Entity Name");
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Entity Name is null or empty");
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