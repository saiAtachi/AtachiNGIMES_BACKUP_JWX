var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
var responseMsg = null;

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
var schemaName = "";
var cdsName = "";
try {
    var body = $.request.body;
    responseBody = responseBody + 'request Body';
    if (body !== undefined) {
        responseBody = responseBody + 'In if';
        var viewData = JSON.parse(body.asString());
        schemaName = viewData.schemaName;
        cdsName = viewData.cdsName;
        var action = viewData.Action;
        var EntityObject = XSDS.$importEntity(schemaName, cdsName + "LCCBMR", {}, {
            $schemaName: schemaName
        });
        responseBody = responseBody + 'LCCBMR';
        var LCCAttribute = XSDS.$importEntity(schemaName, cdsName + "LineClearanceCheckAttribute", {}, {
            $schemaName: schemaName
        });
        responseBody = responseBody + 'LineClearanceCheckAttribute';
        var MappingObject = XSDS.$importEntity(schemaName, cdsName + "LCCMapping", {
            MapId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::LCCDataMapId\""
            }
        });
        responseBody = responseBody + 'Final Line' + action;
        $.response.setBody(responseBody);
        switch (action) {
            case "CheckedBy":
                responseBody = responseBody + "12 ";
                var oEntity = EntityObject.$get(viewData.KeyData);
                if (oEntity !== null) {
                    responseBody = responseBody + "12 ";
                    var oJSONEntityData = viewData.JSONEntityData;
                    oEntity.CheckedBy = oJSONEntityData.CheckedBy;
                    responseBody = responseBody + "viewData.JSONEntityData: " + viewData.JSONEntityData;
                    oEntity.$save();
                    responseBody = responseBody + "7889";
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("PDS CheckedBy Value Updated Successfully for " + oEntity.ProcessStep) + responseBody);
                }
                break;
            case "CreatedBy":
                var oEntity = EntityObject.$get(viewData.KeyData);
                if (oEntity !== null) {
                    var oJSONEntityData = viewData.JSONEntityData;
                    oEntity.CreatedBy = oJSONEntityData.CreatedBy;
                    oEntity.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("PDS CreatedBy Value Updated Successfully for " + oEntity.ProcessStep));
                }
                break;
            case "Start":
                var oEntity = EntityObject.$get(viewData.KeyData);
                if (oEntity !== null) {
                    var oJSONEntityData = viewData.JSONEntityData;
                    oEntity.CreatedTimeStamp = new Date();
                    oEntity.CreatedBy = oJSONEntityData.CreatedBy;
                    oEntity.FinishTimeStamp = new Date();
                    oEntity.$save();
                    var returnArray = [];
                    var lccAttr = LCCAttribute.$query().$where(LCCAttribute.ProcessStep.$eq(viewData.KeyData.ProcessStep).$and(LCCAttribute.LccName.$eq(oJSONEntityData.LccName))).$execute();
                    if (lccAttr.length > 0 && oEntity !== null) {
                        var oPDSKey = getNextKey("LCCObjectMapId");
                        for (var i = 0; i < lccAttr.length; i++) {
                            var oMapping = new MappingObject({
                                Parameter: lccAttr[i].AttributeName,
                                LccName: lccAttr[i].LccName,
                                PDSObjectID: oPDSKey
                            });
                            oMapping.$save();
                            returnArray[i] = oMapping;
                        }
                        oEntity.ObsoleteData = oEntity.PDSObjectID;
                        oEntity.ObsoletedTimeStamp = new Date();
                        oEntity.PDSObjectID = oPDSKey;
                        oEntity.$save();
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify(returnArray));
                    } else {
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("There are no parameters available"));
                    }
                } else {
                    var oJSONEntityData = viewData.JSONEntityData;
                    oJSONEntityData.StartTimeStamp = new Date();
                    oJSONEntityData.CreatedTimeStamp = new Date();
                    oJSONEntityData.FinishTimeStamp = new Date();
                    oEntity = new EntityObject(oJSONEntityData);
                    oEntity.$save();
                    responseMsg = responseMsg + "responseMsg1: ";
                    responseMsg = responseMsg + "responseMsg1: LCCAttribute:.ProcessStep" + LCCAttribute.ProcessStep;
                    responseMsg = responseMsg + "viewData.KeyData.ProcessStep: " + viewData.KeyData.ProcessStep;
                    responseMsg = responseMsg + "LCCAttribute.LccName: " + LCCAttribute.LccName;
                    responseMsg = responseMsg + "viewData.LccName " + oJSONEntityData.LccName;
                    responseMsg = responseMsg + "viewData.KeyData.LccName " + viewData.KeyData.LccName;
                    oEntity.ObsoletedTimeStamp = new Date();
                    oEntity.ObsoleteData = getNextKey("LCCObjectMapId");
                    oEntity.PDSObjectID = getNextKey("LCCObjectMapId");
                    oEntity.$save();
                    var returnArray = [];
                    var lccAttr = LCCAttribute.$query().$where(LCCAttribute.ProcessStep.$eq(viewData.KeyData.ProcessStep).$and(LCCAttribute.LccName.$eq(oJSONEntityData.LccName))).$execute();
                    if (lccAttr.length > 0 && oEntity !== null) {
                        var oPDSKey = oEntity.PDSObjectID;
                        responseMsg = responseMsg + "responseMsg2: ";
                        for (var i = 0; i < lccAttr.length; i++) {
                            var oMapping = new MappingObject({
                                Parameter: lccAttr[i].AttributeName,
                                LccName: lccAttr[i].LccName,
                                PDSObjectID: oPDSKey
                            });
                            oMapping.$save();
                            returnArray[i] = oMapping;
                        }
                        responseMsg = responseMsg + "responseMsg3: ";
                        responseMsg = responseMsg + "responseMsg4: ";
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify(returnArray));
                        //$.response.setBody(JSON.stringify(responseMsg));
                        responseMsg = responseMsg + "responseMsg5: ";
                    } else {
                        $.response.status = $.net.http.CREATED;
                        $.response.setBody(JSON.stringify("There are no parameters available"));
                    }
                }
                break;
            case "ADD":
                var oMapping = MappingObject.$get(viewData.KeyData);
                if (oMapping != null && viewData.RequestData != undefined) {
                    oMapping.Observations = viewData.RequestData.Observations;
                    oMapping.Remarks = viewData.RequestData.Remarks;
                    oMapping.Capacity = viewData.RequestData.Capacity;
                    oMapping.Area = viewData.RequestData.Area;
                    //oMapping.LccName = viewData.RequestData.LccName;
                    oMapping.EquipmentID = viewData.RequestData.EquipmentID;
                    oMapping.$save();
                    var conn = $.hdb.getConnection();
                    var query = 'select A."ProcessStep",A."CreatedBy",A."CheckedBy",A."StartTimeStamp",A."CreatedTimeStamp",A."FinishTimeStamp",B."MapId",B."Parameter",' + 'B."Observations",B."Remarks",B."Capacity",B."Area",B."EquipmentID" from "' + schemaName + '"."' + schemaName + '::' + cdsName + 'LCCBMR" A JOIN "' + schemaName + '"."' + schemaName + '::' + cdsName + 'LCCMapping"' + 'B ON A."PDSObjectID"=B."PDSObjectID"  WHERE A."BatchNumber"=? and  A."ProcessStep"=? and A."LccName"=? order by B."MapId"';
                    var rs = conn.executeQuery(query, viewData.BatchNumber, viewData.RequestData.OperationName, viewData.RequestData.LccName);
                    var returnData = [];
                    for (var i = 0; i < rs.length; i++) {
                        returnData[i] = rs[i];
                    }
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify(returnData));
                }
                break;
            case "REMOVE":
                var oMapping = MappingObject.$get(viewData.KeyData);
                if (oMapping != null) {
                    oMapping.Observations = "";
                    oMapping.Remarks = "";
                    oMapping.Capacity = "";
                    oMapping.Area = "";
                    oMapping.EquipmentID = "";
                    oMapping.LccName = "";
                    oMapping.$save();
                    var conn = $.hdb.getConnection();
                    var query = 'select A."ProcessStep",A."CreatedBy",A."CheckedBy",A."StartTimeStamp",A."CreatedTimeStamp",A."FinishTimeStamp",B."MapId",B."Parameter",' + 'B."Observations",B."Remarks",B."Capacity",B."Area",B."EquipmentID" from "' + schemaName + '"."' + schemaName + '::' + cdsName + 'LCCBMR" A JOIN "' + schemaName + '"."' + schemaName + '::' + cdsName + 'LCCMapping"' + 'B ON A."PDSObjectID"=B."PDSObjectID"  WHERE A."BatchNumber"=? order by A."ProcessStep",B."MapId"';
                    var rs = conn.executeQuery(query, viewData.BatchNumber);
                    var returnData = [];
                    for (var i = 0; i < rs.length; i++) {
                        returnData[i] = rs[i];
                    }
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify(returnData));
                }
                break;
            case "FINISH":
                responseBody = responseBody + 'In Finish>' + viewData.KeyData.BatchNumber + viewData.KeyData.ProcessStep + viewData.KeyData.LccName;
                var oEntity = EntityObject.$get(viewData.KeyData);
                responseBody = responseBody + 'After Suspect';
                if (oEntity !== null) {
                    oEntity.FinishTimeStamp = new Date();
                    oEntity.$save();
                    $.response.status = $.net.http.CREATED;
                    $.response.setBody(JSON.stringify("Finish Time Value Updated Successfully for " + oEntity.ProcessStep));
                }
                break;
            case "get":
                var conn = $.hdb.getConnection();
                var query = 'select A."ProcessStep",A."CreatedBy",A."CheckedBy",A."StartTimeStamp",A."CreatedTimeStamp",A."FinishTimeStamp",B."MapId",B."Parameter",' + 'B."Observations",B."Remarks",B."Capacity",B."Area",B."EquipmentID" from "' + schemaName + '"."' + schemaName + '::' + cdsName + 'LCCBMR" A JOIN "' + schemaName + '"."' + schemaName + '::' + cdsName + 'LCCMapping"' + 'B ON A."PDSObjectID"=B."PDSObjectID"  WHERE A."BatchNumber"=? and A."LccName"=? order by A."ProcessStep",B."MapId"';
                var rs = conn.executeQuery(query, viewData.BatchNumber, viewData.LccName);
                var returnData = [];
                for (var i = 0; i < rs.length; i++) {
                    returnData[i] = rs[i];
                }
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify(returnData));
                break;
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Entity Name is null or empty");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    //$.response.setBody(responseBody);
    $.response.setBody(responseBody);
}