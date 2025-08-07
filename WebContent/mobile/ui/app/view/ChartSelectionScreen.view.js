sap.ui.jsview("app.view.ChartSelectionScreen", {

	getControllerName : function() {
		return "app.view.ChartSelectionScreen";
	},
	createContent : function(oController) {
		 var busyDialog = new sap.m.BusyDialog();  
		var rPage = new sap.m.Page({
			title : "Select Chart",
			showNavButton : true,
			navButtonTap : function() {
				if(saveLaunchPad!="" ){
					app.to("launchPad");
				}
				else{
				app.to("screenSelection");
				}

			},
			content : getControls()
		}).addStyleClass("BackgroundStyle");

		return rPage;

		

		function getControls() {
			var vbox = new sap.m.VBox({
				items : [ schartSelect = new sap.m.Select("SelectChart", {
					placeholder : "Select Chart",
					width : "255px",
					items : [ new sap.ui.core.ListItem("DefectsOperator", {text : "Defects Per Operator"}), 
					          new sap.ui.core.ListItem("DefectsEquipment", {text : "Defects Per Equipment"}),
					          new sap.ui.core.ListItem("DefectsOperation", {text : "Defects Per Operation"}),
					          new sap.ui.core.ListItem("DefectsProductionLine", {text : "Defects Per Production Line"}),
					          new sap.ui.core.ListItem("DefectsDistributionPerOperator", {text : "Defects Distribution Per Operator"}),
					          new sap.ui.core.ListItem("DefectsDistributionPerEquipment", {text : "Defects Distribution Per Equipment"}),
					          new sap.ui.core.ListItem("DefectsDistributionPerOperation", {text : "Defects Distribution Per Operation"}),
					          new sap.ui.core.ListItem("DefectsDistributionPerProductionLine", {text : "Defects Distribution Per Production Line"}),
					          new sap.ui.core.ListItem("WorkInProgress", {text : "Work In Progress"}),
					          new sap.ui.core.ListItem("HowAmIDoing", {text : "How Am I Doing"}),
					          new sap.ui.core.ListItem("Throughput", {text : "Throughput"}),
					          new sap.ui.core.ListItem("StatisticalProcessControl", {text : "Statistical Process Control"}),
					          new sap.ui.core.ListItem("AverageHoldTime", {text : "Average Hold Time"}),
					          new sap.ui.core.ListItem("HoldUnitCount", {text : "Hold Unit Count"}),
					]
				}),

				new sap.m.Button({
					text : 'GO',
					type : sap.m.ButtonType.Accept,
					press: oController.selectChart
				}).addStyleClass("buttonStyle")

				],
				justifyContent : sap.m.FlexJustifyContent.Start,
				alignItems : sap.m.FlexAlignItems.Center
			});
			return vbox;

		}
		
	}

});