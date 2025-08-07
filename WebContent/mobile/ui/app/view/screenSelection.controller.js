sap.ui.controller("app.view.screenSelection", {

	changeScreen : function(){
		  

	saveLaunchPad=[];
		console.log("saveLaunchPad free====>",saveLaunchPad);
		var screenAction = sap.ui.getCore().byId("screenName");
		var selectedScreen = screenAction.getSelectedItem().getText();
		console.log("Selected Screen="+selectedScreen);
		if(selectedScreen == ''){
			alert("Please select one screen.");
			console.log("OOO");
		}
		else{
			
			console.log("kkk");
			if(selectedScreen == 'Create Work Order Lot')
			{
				var workOrderPage = sap.ui.getCore().byId("Create_WorkOrder_Lot");
				if(workOrderPage === undefined){

					workOrderPage = sap.ui.view({id:"Create_WorkOrder_Lot", viewName:"app.view.Create_WorkOrder_Lot", type:sap.ui.core.mvc.ViewType.JS});

					capApp.addPage(workOrderPage);
					console.log("capApp.addPage");
				}
				//loadTable();
				app.to('Create_WorkOrder_Lot');
				console.log("app.to('Create_WorkOrder_Lot')");
			}
			 if(selectedScreen == 'Create MTS Unit'){
				var createUnitPage = sap.ui.getCore().byId("Create_MTS_Unit");
				if(createUnitPage === undefined){

					createUnitPage = sap.ui.view({id:"Create_MTS_Unit", viewName:"app.view.Create_MTS_Unit", type:sap.ui.core.mvc.ViewType.JS});

					capApp.addPage(createUnitPage);
				}
				//loadTable();
				app.to('Create_MTS_Unit');
			}
			if(selectedScreen == 'Standard Transactions'){
				var standardTransactions = sap.ui.getCore().byId("transactions");
				if(standardTransactions === undefined){

					standardTransactions = sap.ui.view({id:"transactions", viewName:"app.view.standardTransactions", type:sap.ui.core.mvc.ViewType.JS});

					capApp.addPage(standardTransactions);
				}
				loadTable();
				app.to('transactions');
			}
			if(selectedScreen == 'Consumption'){
				var consumptionPage = sap.ui.getCore().byId("consumption");
				if(consumptionPage === undefined){
					var consumptionPage = sap.ui.view({id:"consumption", viewName:"app.view.consumption", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(consumptionPage);
					
					
				}loadconsumtion();
				app.to('consumption');
			}
			if(selectedScreen == 'Data Collection'){
				var dcsPage = sap.ui.getCore().byId("dcs");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"dcs", viewName:"app.view.dcs", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('dcs');
			}
			if(selectedScreen == 'Checklist'){
				var checklistPage = sap.ui.getCore().byId("checklist");
				if(checklistPage === undefined){
					var checklistPage = sap.ui.view({id:"checklist", viewName:"app.view.checklist", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(checklistPage);
				}
				app.to('checklist');
			}
			if(selectedScreen == 'Equipment Maintenance Log'){
				var equipmentMaintenanceLogPage = sap.ui.getCore().byId("equipmentMaintenanceLog");
				if(equipmentMaintenanceLogPage === undefined){
					var equipmentMaintenanceLogPage = sap.ui.view({id:"equipmentMaintenanceLog", viewName:"app.view.equipmentMaintenanceLog", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(equipmentMaintenanceLogPage);
				}
				app.to('equipmentMaintenanceLog');
			}
			if(selectedScreen == 'EquipmentLog History'){
				
				var equipmentLogHistory = sap.ui.getCore().byId("equipmentLogHistory");
				 console.log("equipmentLogHistory--",equipmentLogHistory);
				if(equipmentLogHistory === undefined){
					var equipmentLogHistoryPage = sap.ui.view({id:"equipmentLogHistory", viewName:"app.view.equipmentHistory", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(equipmentLogHistoryPage);
				}
				app.to('equipmentLogHistory');
			}
			if(selectedScreen == 'Manufacturing Order'){
				var manufacturingOrderPage = sap.ui.getCore().byId("manufacturing");
				if(manufacturingOrderPage === undefined){
					var manufacturingOrderPage = sap.ui.view({id:"manufacturing", viewName:"app.view.manufacturingOrder", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(manufacturingOrderPage);
				}
				app.to('manufacturing');
			}
			if(selectedScreen == 'eDHR'){
				var eDHRPage = sap.ui.getCore().byId("edhr");
				if(eDHRPage === undefined){
					var eDHRPage = sap.ui.view({id:"edhr", viewName:"app.view.eDHR", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(eDHRPage);
				}
				app.to('edhr');
			}
			if(selectedScreen == 'Analytics'){
				var analytics = sap.ui.getCore().byId("Chart");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"Chart", viewName:"app.view.ChartSelectionScreen", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('Chart');
			}
			if(selectedScreen == 'TestChart'){
				var testDemo = sap.ui.getCore().byId("TestChart");
				if(testDemo === undefined){
					var testDemo = sap.ui.view({id:"TestChart", viewName:"app.view.TestChartDemo", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(testDemo);
				}
				app.to('TestChart');
			}
			if(selectedScreen == 'Material Receiving'){
				var analytics = sap.ui.getCore().byId("MaterialReceiving");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"MaterialReceiving", viewName:"app.view.materialReceiving", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('MaterialReceiving');
			}
			if(selectedScreen == 'Material Master Storage'){
				var analytics = sap.ui.getCore().byId("MaterialMasterStorage");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"MaterialMasterStorage", viewName:"app.view.materialMasterStorage", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('MaterialMasterStorage');
			}
			if(selectedScreen == 'WIP'){
				var analytics = sap.ui.getCore().byId("WIP");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"WIP", viewName:"app.view.Wip", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('WIP');
			}
			if(selectedScreen == 'Genealogy'){
				var analytics = sap.ui.getCore().byId("Genealogy");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"Genealogy", viewName:"app.view.Genealogy", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('Genealogy');
			}
			if(selectedScreen == 'Cockpit'){
				var analytics = sap.ui.getCore().byId("Cockpit");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"Cockpit", viewName:"app.view.Cockpit", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('Cockpit');
			}
			
			if(selectedScreen == 'NCR Log'){
				var analytics = sap.ui.getCore().byId("NCR");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"NCR", viewName:"app.view.NCR", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('NCR');
			}
			
			
			
			
			if(selectedScreen == 'Lot History'){
				var analytics = sap.ui.getCore().byId("LotHistory");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"LotHistory", viewName:"app.view.Lot_History", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('LotHistory');
			}
			
			if(selectedScreen == 'Lot Loss/Gain'){
				var analytics = sap.ui.getCore().byId("LossGainDetails");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"LossGainDetails", viewName:"app.view.Lot_LossGainDetails", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('LossGainDetails');
			}
			if(selectedScreen == 'Lot Split'){
				
				var analytics = sap.ui.getCore().byId("lotSplit");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"lotSplit", viewName:"app.view.LotSplit", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('lotSplit');
			}
			if(selectedScreen == 'Lot Merging'){
				var analytics = sap.ui.getCore().byId("LotMerging");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"LotMerging", viewName:"app.view.lotMerging", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('LotMerging');
			}if(selectedScreen == 'Box Contents'){
				var analytics = sap.ui.getCore().byId("BoxContents");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"BoxContents", viewName:"app.view.BoxContents", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('BoxContents');
			}
			if(selectedScreen == 'Weighing and Dispensing'){
				var analytics = sap.ui.getCore().byId("WeighingandDispensing");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"WeighingandDispensing", viewName:"app.view.WeighingandDispensing", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('WeighingandDispensing');
			}
			if(selectedScreen == 'Finished Weighing and Dispensing'){
				var analytics = sap.ui.getCore().byId("FinishedWeighingandDispensing");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"FinishedWeighingandDispensing", viewName:"app.view.FinishedWeighingandDispensing", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('FinishedWeighingandDispensing');
			}
			if(selectedScreen == 'WorkOrder History'){ 
				var analytics = sap.ui.getCore().byId("WorkOrderHistory");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"WorkOrderHistory", viewName:"app.view.WorkOrderHistory", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('WorkOrderHistory');
			}
			if(selectedScreen == 'Receiving Material Sampling'){ 
				var analytics = sap.ui.getCore().byId("ReceivingMaterialSampling");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"ReceivingMaterialSampling", viewName:"app.view.ReceivingMaterialSampling", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('ReceivingMaterialSampling');
			}
			if(selectedScreen == 'Finished Goods Sampling'){ 
				var analytics = sap.ui.getCore().byId("FinishedGoodsSampling");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"FinishedGoodsSampling", viewName:"app.view.FinishedGoodsSampling", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('FinishedGoodsSampling');
			}
			if(selectedScreen == 'Finished Material Master Storage'){ 
				var analytics = sap.ui.getCore().byId("FinishedMaterialMasterStorage");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"FinishedMaterialMasterStorage", viewName:"app.view.FinishedMaterialMasterStorage", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('FinishedMaterialMasterStorage');
			}
			if(selectedScreen == 'Word Online'){ 
				var WordOnline = sap.ui.getCore().byId("WordOnline");
				if(WordOnline === undefined){
					var WordOnline = sap.ui.view({id:"WordOnline", viewName:"app.view.WordOnlineMobile", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(WordOnline);
				}
				app.to('WordOnline');
			}	
			if(selectedScreen == 'Expenses Report'){ 
				var analytics = sap.ui.getCore().byId("ExpensesReport");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"ExpensesReport", viewName:"app.view.ExpensesReport", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('ExpensesReport');
			}
			if(selectedScreen == 'Employee Expenses'){ 
				var analytics = sap.ui.getCore().byId("EmployeeExpenses");
				if(analytics === undefined){
					var analytics = sap.ui.view({id:"EmployeeExpenses", viewName:"app.view.EmployeeExpenses", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(analytics);
				}
				app.to('EmployeeExpenses');
			}
			if(selectedScreen == 'OEE'){ 
				var analytics = sap.ui.getCore().byId("OEE");
				if(analytics === undefined){
					var Oee = sap.ui.view({id:"OEE", viewName:"app.view.OEEMobile", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(Oee);
				}
				app.to('OEE');
			}if(selectedScreen == 'Dash Board'){ 
				var analytics = sap.ui.getCore().byId("EnergyManagement");
				if(analytics === undefined){
					var EnergyManagement = sap.ui.view({id:"EnergyManagement", viewName:"app.view.EnergyManagement", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(EnergyManagement);
				}
				app.to('EnergyManagement');
			}
			if(selectedScreen == 'Sensor Data History'){ 
				var analytics = sap.ui.getCore().byId("SensorHistory");
				if(analytics === undefined){
					
					var SensorHistory = sap.ui.view({id:"SensorHistory", viewName:"app.view.SensorHistory", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(SensorHistory);
				}
				app.to('SensorHistory');
			}
			if(selectedScreen == 'Change Context'){
				app.to('setContext');
			}

		}


	}


});
function loadconsumtion(){
	var consumptionPage = sap.ui.getCore().byId("consumption");
	//consumptionPage.setTitle("Consumption ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]");
}

function loadTable(){
	standardTransactions.setTitle("Standard Transactions ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]");
	var unitTable = sap.ui.getCore().byId("oTable");
	//var unitText = sap.ui.getCore().byId("unitTextInput");
	var oTemplate = new sap.m.ColumnListItem({
		//type : "Navigation",
		unread : false,
		vAlign : "Middle",
		cells : [
		         new sap.m.Text({
		        	 text : "{UnitKey/UnitNumber}",
		        	 wrapping : false
		         }).addStyleClass("tableText"),
		         new sap.m.Text({
		        	 text: "{UnitKey/OrderItemObj/OrderKey/OrderNumber}",
		        	 wrapping : false
		         }).addStyleClass("tableText"),
		         new sap.m.Text({
		        	 text: "{Status}",
		        	 wrapping : false
		         }).addStyleClass("tableText"), 
		         new sap.m.Text({
		        	 text: "{QtyCreated}",
		        	 wrapping : false
		         }).addStyleClass("tableText"),
		         
		         new sap.m.Text({
		        	 text: "{QtyStarted}",//{QtyStarted}
		        	 wrapping : false
		         }).addStyleClass("tableText")
		         ,
		         new sap.m.Text({
		        	 text: "{Age}",
		        	 wrapping : false
		         }).addStyleClass("tableText")
		         ]
		});
	//loading data in table and combobox
	actionTemplate = new sap.ui.core.ListItem({text: "{actionCombine>UnitKey/UnitNumber}"});
	console.log("Before loading="+new Date());

	var viewData = {};
	viewData.EntityName = "RuntimeUnitStatus";
	viewData.Condition = [ {
		ColumnName : "Status",
		Value : "UNIT_QUEUED",
		ConType : "or"
	}, {
		ColumnName : "Status",
		Value : "UNIT_ON_HOLD",
		ConType : "or"
	}, {
		ColumnName : "Status",
		Value : "UNIT_STARTED",
		ConType : "or"
	},{
		ColumnName : "SelfProcessingAllowed",
		Value : "TRUE",ConType : "and"
	}];
	// , "UNIT_STARTED", "UNIT_ON_HOLD"
	/*viewData.OrderBy = [ {
		ColumnName : "UnitKey.UnitKey",
		Desc : false
	} ];*/
	 viewData.TimeZone    = [{ColumnName :"PlannedCompletionDate"}];
	 viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
	 
	viewData.Match = {
			CurrentOperationName:SHOPFLOOR_OPERATION_NAME
	};
	viewData.OrderBy = [ {ColumnName :
		"CreationTime",Desc:false}];
	viewData.Projection = {
			CurrentOperationName : true,
			QtyCreated : true,
			CreationTime :true,
			QtyStarted : true,
			WorkFlowName : true,
			UnitStatusKey : true,
			Status : true,
			UnitKey : {
				UnitNumber : true,
				UnitKey : true,
				PartKey : true,
				OrderItemObj : {
					OrderItemNumber : true,
					BomKey : true,
					OrderKey : {
						OrderNumber : true,
						ERPOrderNumber : true,
						PlannedCompletionDate : true
					}
				}
			},
			Transactions : {
				EmployeeId : true
			}
	};
	$.ajax({
		type : "POST",
		url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryServiceByAge.xsjs",

		contentType : "application/json",
		data : JSON.stringify(viewData),
		dataType : "json",

		success : function(data) {
			unitModel.setData({unitRows: data});
			unitTable.setModel(unitModel);
			unitTable.bindAggregation("items", { path: "/unitRows", template : oTemplate}); 
			/*sap.ui.getCore().setModel(unitModel,"actionCombine");
			unitText.bindItems("actionCombine>/unitRows",actionTemplate);*/
		}
	});
}