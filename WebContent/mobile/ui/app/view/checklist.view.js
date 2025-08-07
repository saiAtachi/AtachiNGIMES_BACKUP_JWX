sap.ui.jsview("app.view.checklist", {

	getControllerName: function() {
		return "app.view.checklist";
	},
	
	createContent : function(oController) {
		
		var checklistPage = new sap.m.Page({
		  showNavButton: true,
		  title:"",

		 title:"Checklist ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
		  footer: oFooter,
      navButtonTap: function()
      {
    	  if(saveLaunchPad!="" ){
				app.to("launchPad");
			}
			else{
			app.to("screenSelection");
			}

      },
      content: getControls()
        }).addStyleClass("BackgroundStyle");

		return checklistPage;
	
	
	
	}
});