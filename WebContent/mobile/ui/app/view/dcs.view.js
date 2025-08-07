sap.ui.jsview("app.view.dcs", {

	getControllerName: function() {
		return "app.view.dcs";
	},
	
	createContent : function(oController) {

    var DCSPage = new sap.m.Page({
      title:"Data Collection ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
      showNavButton: true,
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

  return DCSPage;
  
  
	}
});