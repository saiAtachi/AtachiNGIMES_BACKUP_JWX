sap.ui.jsview("app.view.launchPad", {

	getControllerName: function() {
		return "app.view.launchPad";
	},
	
	createContent : function(oController) {
		
		
		var shell = new sap.ui.unified.Shell("myShell",{
			content :demo1(),
			icon:"app/img/logo2.png",
            headItems:new sap.ui.unified.ShellHeadItem({tooltip:"Configuration",
				icon:"sap-icon://menu2", showSeparator: false,
				press: function handlePressConfiguration() {
					
					var bState = shell.getShowPane();
					shell.setShowPane(!bState); 
					
				}
				
				
            }),headEndItems: new sap.ui.unified.ShellHeadItem({icon:"sap-icon://log",
				tooltip:"Logoff", showSeparator: false,press:function(){	window.location.href = window.location.href;}}),
          paneContent :[ new sap.m.Button({width:"230px",text:"Change Context",press:function  contextMethod() {

  			var workOrderPage = sap.ui.getCore().byId("Create_WorkOrder_Lot");
  			if(workOrderPage === undefined){

  				workOrderPage = sap.ui.view({id:"Create_WorkOrder_Lot", viewName:"app.view.Create_WorkOrder_Lot", type:sap.ui.core.mvc.ViewType.JS});

  				capApp.addPage(workOrderPage);
  				console.log("capApp.addPage");
  			}
  			//loadTable();
  			app.to('setContext');
  		}}),
                         new sap.m.Button({width:"230px",text:"Analytics",press: function analyticsMethod(){

             				var dcsPage = sap.ui.getCore().byId("Chart");
             				if(dcsPage === undefined){
             					var dcsPage = sap.ui.view({id:"Chart", viewName:"app.view.ChartSelectionScreen", type:sap.ui.core.mvc.ViewType.JS});
             					capApp.addPage(dcsPage);
             				}
             				app.to('Chart');
             				
             		    } }),
             		      new sap.m.Button({width:"230px",text:"Exit to Normal",press: function analyticsMethod(){

             				var dcsPage = sap.ui.getCore().byId("screenSelection");
             				if(dcsPage === undefined){
             					var dcsPage = sap.ui.view({id:"screenSelection", viewName:"app.view.screenSelection", type:sap.ui.core.mvc.ViewType.JS});
             					capApp.addPage(dcsPage);
             				}
             				app.to('screenSelection');
             				
             		    } })],
			user: new sap.ui.unified.ShellHeadUserItem({ showSeparator: false,username:sessionUserId}),
           // search: new sap.m.SearchField(),
			
		});
				
		
		  var model = new sap.ui.model.json.JSONModel({});
		
		
		
		
		
		function demo1(){
		
		
	
		var industryType = ACTIVE_CONFIGURATION_OBJ.IndustryObject.IndustryName;


		
		function  contextMethod() {

			var workOrderPage = sap.ui.getCore().byId("Create_WorkOrder_Lot");
			if(workOrderPage === undefined){

				workOrderPage = sap.ui.view({id:"Create_WorkOrder_Lot", viewName:"app.view.Create_WorkOrder_Lot", type:sap.ui.core.mvc.ViewType.JS});

				capApp.addPage(workOrderPage);
				console.log("capApp.addPage");
			}
			//loadTable();
			app.to('setContext');
		}
		
		function  createWorkorderMethod() {

				var workOrderPage = sap.ui.getCore().byId("Create_WorkOrder_Lot");
				if(workOrderPage === undefined){

					workOrderPage = sap.ui.view({id:"Create_WorkOrder_Lot", viewName:"app.view.Create_WorkOrder_Lot", type:sap.ui.core.mvc.ViewType.JS});

					capApp.addPage(workOrderPage);
					console.log("capApp.addPage");
				}
				//loadTable();
				app.to('Create_WorkOrder_Lot');
		    }
		  function createMtsMethod(){


				var createUnitPage = sap.ui.getCore().byId("Create_MTS_Unit");
				if(createUnitPage === undefined){

					createUnitPage = sap.ui.view({id:"Create_MTS_Unit", viewName:"app.view.Create_MTS_Unit", type:sap.ui.core.mvc.ViewType.JS});

					capApp.addPage(createUnitPage);
				}
				//loadTable();
				app.to('Create_MTS_Unit');	
		    }
		
		  function transactionMethod(){
		    	 var standardTransactions = sap.ui.getCore().byId("transactions");
					if(standardTransactions === undefined){

						standardTransactions = sap.ui.view({id:"transactions", viewName:"app.view.standardTransactions", type:sap.ui.core.mvc.ViewType.JS});

						capApp.addPage(standardTransactions);
					}
					loadTable();
					app.to('transactions');
				
		    }
		  
		  function dcsMethod(){

				var dcsPage = sap.ui.getCore().byId("dcs");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"dcs", viewName:"app.view.dcs", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('dcs');
				
		    }
		  function checklistMethod(){

				var dcsPage = sap.ui.getCore().byId("dcs");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"checklist", viewName:"app.view.checklist", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('checklist');
				
		    }
		  function edhrMethod(){

				var dcsPage = sap.ui.getCore().byId("edhr");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"edhr", viewName:"app.view.eDHR", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('edhr');
				
		    }
		  function workHistoryMethod(){

				var dcsPage = sap.ui.getCore().byId("WorkOrderHistory");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"WorkOrderHistory", viewName:"app.view.WorkOrderHistory", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('WorkOrderHistory');
				
		    }
		  function wipMethod(){

				var dcsPage = sap.ui.getCore().byId("WIP");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"WIP", viewName:"app.view.Wip", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('WIP');
				
		    }
		  function materialStorageMethod(){

				var dcsPage = sap.ui.getCore().byId("MaterialMasterStorage");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"MaterialMasterStorage", viewName:"app.view.materialMasterStorage", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('MaterialMasterStorage');
				
		    }
		  function receivingSamplingMethod(){

				var dcsPage = sap.ui.getCore().byId("ReceivingMaterialSampling");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"ReceivingMaterialSampling", viewName:"app.view.ReceivingMaterialSampling", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('ReceivingMaterialSampling');
				
		    }
		  function weighingMethod(){

				var dcsPage = sap.ui.getCore().byId("WeighingandDispensing");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"WeighingandDispensing", viewName:"app.view.WeighingandDispensing", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('WeighingandDispensing');
				
		    }
		  function finishedMaterialMethod(){

				var dcsPage = sap.ui.getCore().byId("FinishedMaterialMasterStorage");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"FinishedMaterialMasterStorage", viewName:"app.view.FinishedMaterialMasterStorage", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('FinishedMaterialMasterStorage');
				
		    } 
		  function finishedGoodsMethod(){

				var dcsPage = sap.ui.getCore().byId("FinishedGoodsSampling");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"FinishedGoodsSampling", viewName:"app.view.FinishedGoodsSampling", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('FinishedGoodsSampling');
				
		    } 
		  function equipmentMaintenanceMethod(){

				var dcsPage = sap.ui.getCore().byId("equipmentMaintenanceLog");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"equipmentMaintenanceLog", viewName:"app.view.equipmentMaintenanceLog", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('equipmentMaintenanceLog');
				
		    } 
		  function equipmentlogHistoryMethod(){

				var dcsPage = sap.ui.getCore().byId("equipmentLogHistory");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"equipmentLogHistory", viewName:"app.view.equipmentHistory", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('equipmentLogHistory');
				
		    } 
		  function ncrLogMethod(){

				var dcsPage = sap.ui.getCore().byId("NCR");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"NCR", viewName:"app.view.NCR", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('NCR');
				
		    } 
		  function lotSplitMethod(){

				var dcsPage = sap.ui.getCore().byId("lotSplit");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"lotSplit", viewName:"app.view.LotSplit", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('lotSplit');
				
		    } 
		  function lotMergMethod(){

				var dcsPage = sap.ui.getCore().byId("LotMerging");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"LotMerging", viewName:"app.view.lotMerging", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('LotMerging');
				
		    } 
		  function lotLossGainMethod(){

				var dcsPage = sap.ui.getCore().byId("LossGainDetails");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"LossGainDetails", viewName:"app.view.Lot_LossGainDetails", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('LossGainDetails');
				
		    } 
		  function lotHistoryMethod(){

				var dcsPage = sap.ui.getCore().byId("LotHistory");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"LotHistory", viewName:"app.view.Lot_History", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('LotHistory');
				
		    } 
		  function genealogyMethod(){

				var dcsPage = sap.ui.getCore().byId("Genealogy");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"Genealogy", viewName:"app.view.Genealogy", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('Genealogy');
				
		    } 
		  
		  function boxContentMethod(){

				var dcsPage = sap.ui.getCore().byId("BoxContents");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"BoxContents", viewName:"app.view.BoxContents", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('BoxContents');
				
		    } 
		  
		  function analyticsMethod(){

				var dcsPage = sap.ui.getCore().byId("Chart");
				if(dcsPage === undefined){
					var dcsPage = sap.ui.view({id:"Chart", viewName:"app.view.ChartSelectionScreen", type:sap.ui.core.mvc.ViewType.JS});
					capApp.addPage(dcsPage);
				}
				app.to('Chart');
				
		    } 
		    
		    
		  	var industryName=null;
			if (industryType.toLowerCase() === "all")
			{
				industryName ="Shop Floor Objects";
				
			}else{
				industryName=industryType;
			}	
			
		  
		//Starting Tile Creation//  
		  
		
	
			var container = new sap.m.TileContainer({  
			
				tiles: [


			  ],
			/*  editable : true,
			  tileMove : function(oController) {  alert("MOving"+oController.getParameters().tile.getTitle());
 
			  }*/
			
			});

	function loadShopFloor() {
                        	container.removeAllTiles();
								var viewSFData = {};
								viewSFData.EntityName = "ConfigurationValues";
								viewSFData.Match = {
								
									EntityName : ACTIVE_CONFIGURATION_OBJ.IndustryObject.IndustryName
								};

								viewSFData.Projection = {
									EntityName : true,
									AttributeValues : true,ConfigurationAttribute:{AttributeName:true}

								};

								$
										.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/shopfloor/SelectByQueryOrderNumberService.xsjs",

											contentType : "application/json",
											data : JSON.stringify(viewSFData),
											dataType : "json",

										success : function(spItems) {

												console.log(
														"Shop floor Items=",
														spItems);

												for (var i = 0; i < spItems.length; i++) {

													var dataListStr = spItems[i].AttributeValues;

													if (spItems[i].ConfigurationAttribute.AttributeName == "SHOPFLOOR ITEMS") {

														entityTypeList = dataListStr
																.split(";");

													
														if (entityTypeList != null
																&& entityTypeList.length > 0) {

															for (var index = 0; entityTypeList.length > index; index++) {

																if (entityTypeList[index] == "Change Context") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://action-settings",
					                                                                 title : entityTypeList[index] ,
					                                                               //  number: index+1,
					                                                                 press:contextMethod   }));
															          	}
															          	
																if (entityTypeList[index] == "Std Transactions") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://collections-insight",
					                                                                 title : entityTypeList[index] ,
					                                                                // number: index+1,
					                                                                 press:transactionMethod   }));
															          	}
															 	if (entityTypeList[index] == "Create Work Order Lot") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://create",
					                                                                 title : entityTypeList[index] ,
					                                                                // number: index+1,
					                                                                 press:createWorkorderMethod   }));
															          	}
																if (entityTypeList[index] == "Create MTS Unit") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://create-session",
					                                                                 title : entityTypeList[index] ,
					                                                               //  number: index+1,
					                                                                 press:createMtsMethod   }));
															          	}
																if (entityTypeList[index] == "Data Collection") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://crm-service-manager",
					                                                                 title : entityTypeList[index] ,
					                                                               //  number: index+1,
					                                                                 press:dcsMethod   }));
															          	}
																		
																if (entityTypeList[index] == "Checklist") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://activities",
					                                                                 title : entityTypeList[index] ,
					                                                               //  number: index+1,
					                                                                 press:checklistMethod   }));
															          	}
																if (entityTypeList[index] == "eDHR") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://accounting-document-verification",
					                                                                 title : entityTypeList[index] ,
					                                                                // number: index+1,
					                                                                 press:edhrMethod   }));
															          	}
																		
					                                        	if (entityTypeList[index] == "Work Order History") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://activity-items",
					                                                                 title : entityTypeList[index] ,
					                                                                // number: index+1,
					                                                                 press:workHistoryMethod   }));
															          	}
																		
																		
						                                      	if (entityTypeList[index] == "WIP") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://activity-individual",
					                                                                 title : entityTypeList[index] ,
					                                                                // number: index+1,
					                                                                 press:wipMethod   }));
															          	}
																		
							                                	if (entityTypeList[index] == "Material Master Storage") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://sys-monitor",
					                                                                 title : entityTypeList[index] ,
					                                                               //  number: index+1,
					                                                                 press:materialStorageMethod   }));
															          	}
														    	if (entityTypeList[index] == "Receiving Material Sampling") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://action-settings",
					                                                                 title : entityTypeList[index] ,
					                                                               //  number: index+1,
					                                                                 press:receivingSamplingMethod   }));
															          	}
																if (entityTypeList[index] == "Weighing and Dispensing") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://action-settings",
					                                                                 title : entityTypeList[index] ,
					                                                               //  number: index+1,
					                                                                 press:weighingMethod   }));
															          	}
																		
											                	if (entityTypeList[index] == "Finished Weighing and Dispensing") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://action-settings",
					                                                                 title : entityTypeList[index] ,
					                                                               //  number: index+1,
					                                                                 press:weighingMethod   }));
															          	}
																		
															if (entityTypeList[index] == "Finished Material Master Storage") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://action-settings",
					                                                                 title : entityTypeList[index] ,
					                                                               //  number: index+1,
					                                                                 press:finishedMaterialMethod   }));
															          	}
																		
															if (entityTypeList[index] == "Finished Goods Sampling") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://action-settings",
					                                                                 title : entityTypeList[index] ,
					                                                               //  number: index+1,
					                                                                 press:finishedGoodsMethod   }));
															          	}
															if (entityTypeList[index] == "Equipment MaintenanceLog") {
																
																container.addTile(new sap.m.StandardTile({
			                                                                   	 icon:"sap-icon://wrench",
				                                                                 title : entityTypeList[index] ,
				                                                                // number: index+1,
				                                                                 press:equipmentMaintenanceMethod   }));
														          	}
																	
															if (entityTypeList[index] == "EquipmentLog History") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://add-activity-2",
					                                                                 title : entityTypeList[index] ,
					                                                               //  number: index+1,
					                                                                 press:equipmentlogHistoryMethod   }));
															          	}
																		
															if (entityTypeList[index] == "NCR") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://records",
					                                                                 title : entityTypeList[index] ,
					                                                               //  number: index+1,
					                                                                 press:ncrLogMethod   }));
															          	}
																		
															if (entityTypeList[index] == "Lot Splits") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://tree",
					                                                                 title : entityTypeList[index] ,
					                                                               //  number: index+1,
					                                                                 press:lotSplitMethod   }));
															          	}
																		
																		
															if (entityTypeList[index] == "Lot Merging") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://journey-change",
					                                                                 title : entityTypeList[index] ,
					                                                                // number: index+1,
					                                                                 press:lotMergMethod   }));
															          	}
																		
													    	if (entityTypeList[index] == "Lot Loss/Gain") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://compare-2",
					                                                                 title : entityTypeList[index] ,
					                                                                // number: index+1,
					                                                                 press:lotLossGainMethod   }));
															          	}
													    	if (entityTypeList[index] == "Lot History") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://history",
					                                                                 title : entityTypeList[index] ,
					                                                               //  number: index+1,
					                                                                 press:lotHistoryMethod   }));
															          	}
													    	if (entityTypeList[index] == "Genealogy") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://overview-chart",
					                                                                 title : entityTypeList[index] ,
					                                                               //  number: index+1,
					                                                                 press:genealogyMethod   }));
															          	}
														
										                	if (entityTypeList[index] == "Box Contents") {
															
																	container.addTile(new sap.m.StandardTile({
				                                                                   	 icon:"sap-icon://sap-box",
					                                                                 title : entityTypeList[index] ,
					                                                                // number: index+1,
					                                                                 press:boxContentMethod   }));
															          	}
											
										                	if (entityTypeList[index] == "BMR") {		index-1;	}
										                	if (entityTypeList[index] == "Cockpit") {		index-1;	}
										                	if (entityTypeList[index] == "Cockpit1") {		index-1;	}
	                                                        if (entityTypeList[index] == "Unit History") {		index-1;	}
														    if (entityTypeList[index] == "Label") {		index-1;	}
                                                            if (entityTypeList[index] == "eBMR") {		index-1;	}
                                                            if (entityTypeList[index] == "Non Std Transactions") {		index-1;	}
                                                            if (entityTypeList[index] == "Create Batch Lot") {		index-1;	}
                                                            if (entityTypeList[index] == "Create MTS Batch Lot") {		index-1;	}
                                                           // if (entityTypeList[index] == "BMR") {		index--;	}
                                                            //if (entityTypeList[index] == "BMR") {		index--;	}

									    			
						          	

															}

														
														}
													}else if(spItems[i].ConfigurationAttribute.AttributeName=="Unit_Start_Allowed_Before_Part_Issue")
														{
														
														if(dataListStr=='true')
															{
															Unit_Start_Allowed_Before_Part_Issue=true;
															}
														
														}
												}

											}
										});
	container.setModel(model);
							}


		
			loadShopFloor();
		
		
				
		var oPage = new sap.m.Page({
  		        title:industryName,
  		        icon:"img/SAPLogo.gif",
  		        showNavButton: true,
  		        footer: oFooter, enableScrolling: false, 
              navButtonTap: function()
              {
                app.to("screenSelection");
              },
  		      content:[container]
  		          }).addStyleClass("BackgroundStyle");
  	
			
			
			

			var app1 = new sap.m.App({  	 title : industryName,	  pages: [  
			    oPage 
			  ]
			});
			

		
		
          return app1;  
          
	}
             
			
			return shell;
      
}
		
	
});