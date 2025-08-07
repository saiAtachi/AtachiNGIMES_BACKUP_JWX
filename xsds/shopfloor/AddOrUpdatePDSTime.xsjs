var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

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
    if (body !== undefined) {
        var viewData = JSON.parse(body.asString());
        var oJSONEntityData = viewData.JSONEntityData;
        var action = viewData.Action;
        schemaName = viewData.schemaName;
        cdsName = viewData.cdsName;
        var EntityObject = XSDS.$importEntity(schemaName, cdsName + "ProcessDataSetBMR", {}, {
            $schemaName: schemaName
        });
        var MappingObject = XSDS.$importEntity(schemaName, cdsName + "ProcessSetMapping", {
            MapId: {
                $key: "\"" + schemaName + "\".\"" + schemaName + ".sequence::PDSDataMapId\""
            }
        });
        var oEntity = EntityObject.$get(viewData.KeyData);
        if (oEntity !== null) {
            if (action === "Start") {
                oEntity.StartTimeStamp = new Date();
                oEntity.CreatedBy = oJSONEntityData.CreatedBy;
                oEntity.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("PDS Start Time Updated Successfully for " + oEntity.SetName));
            } else if (action === "CheckedBy") {
                oEntity.CheckedBy = oJSONEntityData.CheckedBy;
                oEntity.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("PDS CheckedBy Value Updated Successfully for " + oEntity.SetName));
            } else if (action === "CreatedBy") {
                oEntity.CreatedBy = oJSONEntityData.CreatedBy;
                oEntity.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("PDS CreatedBy Value Updated Successfully for " + oEntity.SetName));
            } else {
                oEntity.CreatedTimeStamp = new Date();
                oEntity.CreatedBy = oJSONEntityData.CreatedBy;
                oEntity.FinishTimeStamp = new Date();
                oEntity.$save();
                if (viewData.PDSdata !== undefined && oEntity !== null) {
                    var oPDSKey = getNextKey("PDSObjectMapId");
                    for (var i = 0; i < viewData.PDSdata.length; i++) {
                        var oMapping = new MappingObject(viewData.PDSdata[i]);
                        oMapping.PDSObjectID = oPDSKey;
                        //oMapping.PdsName = oJSONEntityData.PdsName;
                        oMapping.$save();
                    }
                    oEntity.ObsoleteData = oEntity.PDSObjectID;
                    oEntity.ObsoletedTimeStamp = new Date();
                    oEntity.PDSObjectID = oPDSKey;
                    oEntity.$save();
                }
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("PDS Object Modified Successfully  " + oEntity.SetName));
            }
        } else {
            //oJSONEntityData.FinishTimeStamp = new Date();
            var oEntity = new EntityObject(viewData.KeyData);
            oEntity.StartTimeStamp = new Date();
            oEntity.CreatedTimeStamp = new Date();
            oEntity.$save();
            if (viewData.PDSdata !== undefined && viewData.PDSdata.length > 0 && oEntity !== null) {
                var oPDSKey = getNextKey("PDSObjectMapId");
                for (var i = 0; i < viewData.PDSdata.length; i++) {
                    var oMapping = new MappingObject(viewData.PDSdata[i]);
                    oMapping.PDSObjectID = oPDSKey;
                    //oMapping.PdsName = oJSONEntityData.PdsName;
                    oMapping.$save();
                }
                oEntity.PDSObjectID = oPDSKey;
                oEntity.$save();
            }
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("PDS Object Created Successfully " + oEntity.SetName));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Entity Name is null or empty");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}