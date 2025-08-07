var responseBody = "";
$.import("sap.hana.xs.libs.dbutils", "xsds");
var XSDS = $.sap.hana.xs.libs.dbutils.xsds;
try {

		var body = $.request.body;
	    var viewData     = JSON.parse(body.asString());
	    var schemaName   = viewData.schemaName;
	    var dsName      = viewData.cdsName;

    var viewData = {
        Formula: "(Part.ProductsPerComponent*Equipment.MachineSpeed)/(Equipment.MachineSpeed+1)",
        PartKey: {
            PartName: "Povidone_K25",
            PartRevision: 1
        },
        EquipmentKey: {
            EquipmentName: "Weighing balance"
        }
    };
    var formula = viewData.Formula;
    var partkey = viewData.PartKey;
    var equipmentName = viewData.EquipmentKey;
    var PartObject = XSDS.$importEntity(schemaName, dsName+"Part", {}, {
        $schemaName: schemaName
    });
    var EquipmentObject = XSDS.$importEntity(schemaName, dsName+"Equipment", {}, {
        $schemaName: schemaName
    });
    var partObj = PartObject.$get(partkey);
    var equipmentObj = EquipmentObject.$get(equipmentName);
  
    formula = formula.split("Part").join("partObj");
    formula = formula.split("Equipment").join("equipmentObj");
    responseBody = "Formula" + formula;
    var value = eval(formula);
    $.response.status = $.net.http.CREATED;
    $.response.setBody(JSON.stringify("Formula = " + formula + ", Calculated Value = " + value));
   
} catch (exception) {
    responseBody = responseBody + 'Exception===>' + exception.message;
    $.response.status = $.net.http.BAD_REQUEST;
    $.response.setBody(responseBody);
}