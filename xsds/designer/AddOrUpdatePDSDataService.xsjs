// creating entity objects.
var responseBody = null;
function getEntityKey(obj1) {
    var result = "";
    for (var key in obj1) {
        if (result === "") result = result + obj1[key];
        else result = result + "__" + obj1[key];
    }
    return result;
}
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {
    var viewData = {};
    viewData.BatchNumber = "A123456";
    viewData.ProcessStep = "Receiving";
    viewData.SetName = "Set1";
    var keyData = {};
    keyData.BatchNumber = "A123456";
    keyData.ProcessStep = "Receiving";
    keyData.SetName = "Set1";
    var jsondata = {
        aa: "Hiiii"
    };
    var str = JSON.stringify(jsondata);
    var data = new Blob([str], {
        type: 'text/plain'
    });
    var reader = new FileReader();
    reader.onload = function() {
        var text = reader.result;
        console.log(text);
        var jsonData = JSON.parse(text);
        console.log("A value", jsonData.aa);
    };
    reader.readAsText(data);
    viewData.PDSSetData = b;
    viewData.CreatedBy = "admin";
    var oJSONEntityData = viewData;
    
    var schemaName = viewData.schemaName;
    var cdsName    = viewData.cdsName;
    
    
    var EntityObject = XSDS.$importEntity(schemaName, cdsName+"ProcessDataSetBMR", {}, {
        $schemaName: schemaName
    });
    if (EntityObject !== undefined && EntityObject !== null) {
        var oEntity = EntityObject.$get(keyData);
        if (oEntity !== null) {
            oEntity.$discard();
            var newEntity = new EntityObject(oJSONEntityData);
            newEntity.$save();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("Object Modified and Saved Successfully==> " + getEntityKey(keyData)
                /* + changes */
            ));
        } else {
            oEntity = new EntityObject(oJSONEntityData);
            oEntity.$save();
            $.response.status = $.net.http.CREATED;
            $.response.setBody(JSON.stringify("Object Created Successfully==> " + getEntityKey(keyData)));
        }
    } else {
        $.response.status = $.net.http.BAD_REQUEST;
        $.response.setBody("Invalid Entity Name");
    }
} catch (exception) {
    responseBody = responseBody + ' [' + exception.message + ']';
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
} finally {}