sap.ui.controller("app.view.ChartSelectionScreen", {

	
	selectChart : function(){

		var screens = sap.ui.getCore().byId("SelectChart");
		var selectedScreen = screens.getSelectedItem().getText();

		
			if(selectedScreen == 'Defects Per Operator'){
				var DefectsEquipmentPage = sap.ui.getCore().byId("defectsOperator");
				if(DefectsEquipmentPage === undefined){
					var DefectsEquipmentPage = sap.ui.view({id:"defectsOperator", viewName:"app.view.defectsOperator", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(DefectsEquipmentPage);
				}
				app.to('defectsOperator');
			}
			if(selectedScreen == 'Defects Per Equipment'){
				var DefectsEquipmentPage = sap.ui.getCore().byId("defectsEquipment");
				if(DefectsEquipmentPage === undefined){
					var DefectsEquipmentPage = sap.ui.view({id:"defectsEquipment", viewName:"app.view.defectsEquipment", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(DefectsEquipmentPage);
				}
				app.to('defectsEquipment');
			}
			if(selectedScreen == 'Defects Per Operation'){
				var DefectsOperationPage = sap.ui.getCore().byId("defectsOperation");
				if(DefectsOperationPage === undefined){
					var DefectsOperationPage = sap.ui.view({id:"defectsOperation", viewName:"app.view.defectsOperation", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(DefectsOperationPage);
				}
				app.to('defectsOperation');
			}
			if(selectedScreen == 'Defects Per Production Line'){
				var DefectsProductionLinePage = sap.ui.getCore().byId("defectsProductionLine");
				if(DefectsProductionLinePage === undefined){
					var DefectsProductionLinePage = sap.ui.view({id:"defectsProductionLine", viewName:"app.view.defectsProductionLine", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(DefectsProductionLinePage);
				}
				app.to('defectsProductionLine');
			}
			if(selectedScreen == 'Defects Distribution Per Operator'){
				var DefectsDistributionPerOperatorPage = sap.ui.getCore().byId("defectsDistributionPerOperator");
				if(DefectsDistributionPerOperatorPage === undefined){
					var DefectsDistributionPerOperatorPage = sap.ui.view({id:"defectsDistributionPerOperator", viewName:"app.view.defectsDistributionPerOperator", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(DefectsDistributionPerOperatorPage);
				}
				app.to('defectsDistributionPerOperator');
			}
			if(selectedScreen == 'Defects Distribution Per Equipment'){
				var DefectsDistributionPerEquipmentPage = sap.ui.getCore().byId("defectsDistributionPerEquipment");
				if(DefectsDistributionPerEquipmentPage === undefined){
					var DefectsDistributionPerEquipmentPage = sap.ui.view({id:"defectsDistributionPerEquipment", viewName:"app.view.defectsDistributionPerEquipment", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(DefectsDistributionPerEquipmentPage);
				}
				app.to('defectsDistributionPerEquipment');
			}
			if(selectedScreen == 'Defects Distribution Per Operation'){
				var DefectsDistributionPerOperationPage = sap.ui.getCore().byId("defectsDistributionPerOperation");
				if(DefectsDistributionPerOperationPage === undefined){
					var DefectsDistributionPerOperationPage = sap.ui.view({id:"defectsDistributionPerOperation", viewName:"app.view.defectsDistributionPerOperation", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(DefectsDistributionPerOperationPage);
				}
				app.to('defectsDistributionPerOperation');
			}
			if(selectedScreen == 'Defects Distribution Per Production Line'){
				var DefectsDistributionPerProductionLinePage = sap.ui.getCore().byId("defectsDistributionPerProductionLine");
				if(DefectsDistributionPerProductionLinePage === undefined){
					var DefectsDistributionPerProductionLinePage = sap.ui.view({id:"defectsDistributionPerProductionLine", viewName:"app.view.defectsDistributionPerProductionLine", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(DefectsDistributionPerProductionLinePage);
				}
				app.to('defectsDistributionPerProductionLine');
			}	
			if(selectedScreen == 'Work In Progress'){				
				var WorkInProgressPage = sap.ui.getCore().byId("WKP");
				if(WorkInProgressPage === undefined){
					var WorkInProgressPage = sap.ui.view({id:"WKP", viewName:"app.view.WorkInProgress", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(WorkInProgressPage);
				}
				app.to('WKP');
			}
			if(selectedScreen == 'Average Hold Time'){
				var AverageHoldTimePage = sap.ui.getCore().byId("AHT");
				if(AverageHoldTimePage === undefined){
					var AverageHoldTimePage = sap.ui.view({id:"AHT", viewName:"app.view.AverageHoldTime", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(AverageHoldTimePage);
				}
				app.to('AHT');
			}
			if(selectedScreen == 'Hold Unit Count'){
				var HoldUnitCountPage = sap.ui.getCore().byId("HUC");
				if(HoldUnitCountPage === undefined){
					var HoldUnitCountPage = sap.ui.view({id:"HUC", viewName:"app.view.HoldUnitCount", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(HoldUnitCountPage);
				}
				app.to('HUC');
			}
			
			if(selectedScreen == 'How Am I Doing'){
				var HowAmIDoingPage = sap.ui.getCore().byId("HAmID");
				if(HowAmIDoingPage === undefined){
					var HowAmIDoingPage = sap.ui.view({id:"HAmID", viewName:"app.view.HowAmIDoing", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(HowAmIDoingPage);
				}
				app.to('HAmID');
			}
			if(selectedScreen == 'Throughput'){
				var ThroughputPage = sap.ui.getCore().byId("Thruput");
				if(ThroughputPage === undefined){
					var ThroughputPage = sap.ui.view({id:"Thruput", viewName:"app.view.Throughput", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(ThroughputPage);
				}
				app.to('Thruput');
			}
			if(selectedScreen == 'Statistical Process Control'){
				var StatisticalProcessControlPage = sap.ui.getCore().byId("SPC");
				if(StatisticalProcessControlPage === undefined){
					var StatisticalProcessControlPage = sap.ui.view({id:"SPC", viewName:"app.view.StatisticalProcessControl", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(StatisticalProcessControlPage);
				}
				app.to('SPC');
			}
	}
});
