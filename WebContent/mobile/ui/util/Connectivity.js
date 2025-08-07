jQuery.sap.declare("util.Connectivity");

//var serviceUrl = "/sap/hana/democontent/epmNext/services/salesOrders.xsodata";

var capaService=null;


function getServiceURL(){
  var protocol = '';
  var parts = (document.URL.substring()).split("://");
  if (parts.length == 2) {
    protocol = parts[0] + "://";
    rest = parts[1].split("/");
  } else {
    protocol = "";
    rest = parts[0].split("/");
  }
  capaService = protocol + rest[0]
          + "/GoalSRDev/odata/GoalSRDev.UIApp";
	return capaService;
}

function createModel(){


  //capaModel = 
  
  capaModel=   new sap.ui.model.odata.ODataModel(
            capaService, true);
	//var oModel = new sap.ui.model.odata.ODataModel(getServiceURL(), true, "", "", null, null, null, true);
  capaModel.setCountSupported(false);
  capaModel.setSizeLimit(50000);
	// set global models
	sap.ui.getCore().setModel(capaModel);
	
	capaModel.attachRequestCompleted(function(oEvent) {
		sap.ui.getCore().getEventBus().publish("busyDialog","close");
	});

	capaModel.attachRequestSent(function(oEvent) {
		sap.ui.getCore().getEventBus().publish("busyDialog","open");
	});

	capaModel.attachParseError(function(oEvent) {
		displayError({
		message : oEvent.getParameter("message"),
		responseText : oEvent.getParameter("responseText"),
		statusCode : oEvent.getParameter("statusCode"),
		statusText : oEvent.getParameter("statusText")
		});
	});

	capaModel.attachRequestFailed(function(oEvent) {
		displayError({
		message : oEvent.getParameter("message"),
		responseText : oEvent.getParameter("responseText"),
		statusCode : oEvent.getParameter("statusCode"),
		statusText : oEvent.getParameter("statusText")
		});
	});
}