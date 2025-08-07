jQuery.sap.declare("Application");
jQuery.sap.require("sap.ui.app.Application");
sap.ui.localResources("util");
sap.ui.app.Application.extend("Application", {
	
	init : function() {

		jQuery.sap.require("util.Utility");
		jQuery.sap.require("util.Formatter");
		jQuery.sap.require("util.BusyDialogHandler");
		//jQuery.sap.require("sap.ndc.BarcodeScanner");
		//Call the method that created the model - login dialog will popup as no credantial where given 
		//createModel();
	},
	 
	main : function() {		
		sap.ui.localResources("app.view");
		var root = this.getRoot();

		capApp = new sap.m.App("NGIMES",{initialPage:"login"});  
		var loginPage = sap.ui.view({id:"login", viewName:"app.view.login", type:sap.ui.core.mvc.ViewType.JS});  

		capApp.addPage(loginPage);
		capApp.placeAt(root);  


		//sap.ui.jsview("app.view.login", "app.view.login").placeAt(root);
	}
});