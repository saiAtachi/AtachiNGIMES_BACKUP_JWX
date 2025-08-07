var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;

function ab2str(buf) {
    return String.fromCharCode.apply(null, new Uint16Array(buf));
}
try {
    var jsonObj = {};
    var contents = [];
    responseBody = responseBody + "1";
    jsonObj.BatchNumber = $.request.entities[0].body.asString();
    jsonObj.ProcessStep = $.request.entities[1].body.asString();
    jsonObj.SetName = $.request.entities[2].body.asString();
    jsonObj.PDSSetData = $.request.entities[3].body.asArrayBuffer();
    jsonObj.CreatedBy = $.request.entities[4].body.asString();
    responseBody = responseBody + JSON.stringify(contents);
    var sEntityName = "ProcessDataSetBMR";
    if (sEntityName !== undefined && sEntityName !== null && sEntityName !== "") {
        var EntityObject = XSDS.$importEntity("AtachiNGIMES", "CDSAtachiNGIMES." + sEntityName, {}, {
            $schemaName: "AtachiNGIMES"
        });
        var keyData = {
            BatchNumber: jsonObj.BatchNumber,
            ProcessStep: jsonObj.ProcessStep,
            SetName: jsonObj.SetName
        };
        if (EntityObject !== undefined && EntityObject !== null) {
            var oEntity = EntityObject.$get(keyData);
            if (oEntity !== null) {
                if (oEntity.PDSSetData !== null) {
                    oEntity.ObsoleteData = oEntity.PDSSetData
                    oEntity.ObsoletedTimeStamp = new Date();
                }
                oEntity.PDSSetData = jsonObj.PDSSetData;
                oEntity.CreatedTimeStamp = new Date();
                oEntity.CreatedBy = jsonObj.CreatedBy;
                oEntity.FinishTimeStamp = new Date();
                oEntity.$save();
                $.response.contentType = 'text/plain';
                $.response.setBody(oEntity.PDSSetData);
                $.response.status = $.net.http.OK;
            } else {
                oEntity = new EntityObject(jsonObj);
                oEntity.$save();
                $.response.status = $.net.http.CREATED;
                $.response.setBody(JSON.stringify("PDS Data Created newly for" + jsonObj.BatchNumber + jsonObj.SetName));
            }
        } else {
            $.response.status = $.net.http.BAD_REQUEST;
            $.response.setBody("Invalid Entity Name");
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Entity Name is null or empty");
    }
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}