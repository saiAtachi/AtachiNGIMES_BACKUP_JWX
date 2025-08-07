sap.ui.jsview("app.view.test", {

	getControllerName: function() {
		return "app.view.test";
	},
	
	createContent : function(oController) {
		
		// create login
		console.log('Inside test view');
		var Charts = new sap.m.Page({
		      title:"Analytics",
		      showNavButton: true,
		      footer: oFooter,
		      navButtonTap: function()
		      {
		        app.to("screenSelection");
		      },
		      content: getControls()
		        }).addStyleClass("BackgroundStyle");

		  return Charts;
		
	}
});