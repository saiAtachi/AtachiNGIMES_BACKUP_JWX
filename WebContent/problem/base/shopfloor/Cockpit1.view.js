
sap.ui.jsview("problem.base.shopfloor.Cockpit1", {
	getControllerName : function() 
	{
		return "problem.base.shopfloor.Cockpit1";
	},
	createContent : function(oController) 
	{
		
		
		var serverResponse = new sap.ui.commons.TextView({
			
			design : sap.ui.commons.TextViewDesign.H5
		});
		
		serverResponse.setText("Please Configure Buttons from Configuration Operation.");
		var StdButton = new sap.ui.commons.Button(
				{
					text : "STR_TXN",
					 width: "100px",
				      height: "50px",
					style : sap.ui.commons.ButtonStyle.Accept,
					
					press : function() {
						
						viewName = "problem.base.shopfloor.Standard_Transactions"; 
						var view = sap.ui.view({viewName: viewName, type: sap.ui.core.mvc.ViewType.JS});
				     	mainPanel.removeAllContent();         	
				     	mainPanel.setTitle(new sap.ui.core.Title({text: "Standard_Transactions"}));
				     //	mainPanel.addButton(oCollapseButton1);
				     	mainPanel.addContent(view);			
				     	analyticMainCell.removeAllContent();
						analyticMainCell.addContent(mainPanel);
						layoutUnit.createRow(analyticMainCell);
						
					}
		
				});
		
		
		var checkListButton = new sap.ui.commons.Button(
				{
					text : "CheckList",
					 width: "100px",
				     height: "50px",
					style : sap.ui.commons.ButtonStyle.Accept,
					
					press : function() {
						viewName = "problem.base.shopfloor.Checklist"; 
						var view = sap.ui.view({viewName: viewName, type: sap.ui.core.mvc.ViewType.JS});
				     	mainPanel.removeAllContent();         	
				     	mainPanel.setTitle(new sap.ui.core.Title({text:"Check List"}));
				     //	mainPanel.addButton(oCollapseButton1);
				     	mainPanel.addContent(view);			
				     	analyticMainCell.removeAllContent();
						analyticMainCell.addContent(mainPanel);
						layoutUnit.createRow(analyticMainCell);
					}
		
				});
		
		var dcsButton = new sap.ui.commons.Button(
				{
					text : "DCS",
					 width: "100px",
				     height: "50px",
					style : sap.ui.commons.ButtonStyle.Accept,
					
					press : function() {
						
						viewName = "problem.base.shopfloor.Data_Collection";
						var view = sap.ui.view({viewName: viewName, type: sap.ui.core.mvc.ViewType.JS});
				     	mainPanel.removeAllContent();         	
				     	mainPanel.setTitle(new sap.ui.core.Title({text: "Data_Collection"}));
				     //	mainPanel.addButton(oCollapseButton1);
				     	mainPanel.addContent(view);			
				     	analyticMainCell.removeAllContent();
						analyticMainCell.addContent(mainPanel);
						layoutUnit.createRow(analyticMainCell); 
					}
		
				});
		var lotSplitButton = new sap.ui.commons.Button(
				{
					text : "LOT_SPLIT",
					 width: "100px",
				     height: "50px",
					style : sap.ui.commons.ButtonStyle.Accept,
					
					press : function() {
						
						viewName = "problem.base.shopfloor.LotSplit";
						var view = sap.ui.view({viewName: viewName, type: sap.ui.core.mvc.ViewType.JS});
				     	mainPanel.removeAllContent();         	
				     	mainPanel.setTitle(new sap.ui.core.Title({text: "Lot Split"}));
				     //	mainPanel.addButton(oCollapseButton1);
				     	mainPanel.addContent(view);			
				     	analyticMainCell.removeAllContent();
						analyticMainCell.addContent(mainPanel);
						layoutUnit.createRow(analyticMainCell);
					}
		
				});
		var lotMergeButton = new sap.ui.commons.Button(
				{
					text : "LOT_MERGE",
					 width: "100px",
				     height: "50px",
					style : sap.ui.commons.ButtonStyle.Accept,
					
					press : function() {
						
						viewName = "problem.base.shopfloor.lotMerging";
						var view = sap.ui.view({viewName: viewName, type: sap.ui.core.mvc.ViewType.JS});
				     	mainPanel.removeAllContent();         	
				     	mainPanel.setTitle(new sap.ui.core.Title({text: "Lot Merging"}));
				     //	mainPanel.addButton(oCollapseButton1);
				     	mainPanel.addContent(view);			
				     	analyticMainCell.removeAllContent();
						analyticMainCell.addContent(mainPanel);
						layoutUnit.createRow(analyticMainCell);
						 
						 
					}
		
				});
		
		var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '1100px',
			columns : 8,
			widths : [ '120px', '160px', '120px', '130px',
						'120px', '120px','100px','100px']});
		
		    var controlsList = [ ];
		 
			var viewData = {};
			viewData.EntityName = "ConfigurationValues";
			viewData.Condition = [ {
				ColumnName : "ConfigurationName",
				Value : configNameGlobal,
				ConType : "and"
			}, {
				ColumnName : "EntityName",
				Value : SHOPFLOOR_OPERATION_NAME,
				ConType : "and"
			} ];

			viewData.Projection = {
				AttributeValues : true,
				ConfigurationAttribute : {
					AttributeType : true
				}
			};
			$
					.ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

						contentType : "application/json",
						data : JSON.stringify(viewData),
						dataType : "json",

						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
							var results = data;
							if (results != null
									&& results.length > 0) {
								
								for (var index = 0; index < results.length; index++) {
									
									switch (results[index].ConfigurationAttribute.AttributeType) {
								
									case 'Button':
										console.log("Inside Buttons--",results[index].AttributeValues);
										var configButtonsStringLen = results[index].AttributeValues.length;
										console.log("configButtonsStringLen--",configButtonsStringLen);
										
										if (configButtonsStringLen != null  && configButtonsStringLen > 0) {
											
											console.log("111111111111111111111");
											serverResponse.setText("");
											controlsList[controlsList.length] = StdButton;
										}

										break;
										
									case 'DataCollectionSet':
										console.log("Inside DCS--",results[index].AttributeValues);
										var configDcsStringLen = results[index].AttributeValues.length;
										
										if (configDcsStringLen != null  && configDcsStringLen > 0) {
										
											console.log("22222222222222222");
											serverResponse.setText("");
											controlsList[controlsList.length] = dcsButton;
										}

										break;	
										
									case 'CheckList':
										console.log("Inside CheckList--",results[index].AttributeValues);
										var configCheckListLen = results[index].AttributeValues.length;
										
										if (configCheckListLen != null  && configCheckListLen > 0) {
											
											console.log("3333333333333333");
											serverResponse.setText("");
											controlsList[controlsList.length] = checkListButton;
										}

										break;	
								
										

									default:
										console
												.log(results[index].ConfigurationAttribute.AttributeType
														+ "="
														+ results[index].AttributeValues);

									}
								}
								console.log("Control list",controlsList);	
								layoutUnit.createRow(controlsList[0],
										controlsList[1],
										controlsList[2],
										controlsList[3],
										controlsList[4]);	
							}
							
						}});
						
		
		 
			///////////////////////////////////////// Lot Merge /////////////////////////////////////////////////
			var viewData = {};
			viewData.EntityName = "ConfigurationValues";
			viewData.Condition = [ {
				ColumnName : "ConfigurationName",
				Value : configNameGlobal,
				ConType : "and"
			}, {
				ColumnName : "EntityName",
				Value : SHOPFLOOR_OPERATION_NAME,
				ConType : "and"
			}
			, {
				ColumnName : "ConfigurationAttribute.AttributeName",
				Value : "Lot_Merge_Allowed",
				ConType : "and"
			}];

			viewData.Projection = {
				AttributeValues : true,
				
			};
			$
					.ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

						contentType : "application/json",
						data : JSON.stringify(viewData),
						dataType : "json",

						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
						   
						   	var results = data[0].AttributeValues;
							
							if (results == "true") {
								
								serverResponse.setText("");
								console.log("results1",results);
								controlsList[controlsList.length] = lotMergeButton;
							}
						}});

   ///////////////////////////////////////// Lot_Split_Allowed /////////////////////////////////////////////////
			var viewData = {};
			viewData.EntityName = "ConfigurationValues";
			viewData.Condition = [ {
				ColumnName : "ConfigurationName",
				Value : configNameGlobal,
				ConType : "and"
			}, {
				ColumnName : "EntityName",
				Value : SHOPFLOOR_OPERATION_NAME,
				ConType : "and"
			}
			, {
				ColumnName : "ConfigurationAttribute.AttributeName",
				Value : "Lot_Split_Allowed",
				ConType : "and"
			}];

			viewData.Projection = {
				AttributeValues : true,
				
			};
			$
					.ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

						contentType : "application/json",
						data : JSON.stringify(viewData),
						dataType : "json",

						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
							
							var results = data[0].AttributeValues;
							if (results == "true") {
								
								serverResponse.setText("");
								console.log("results2",results);
								controlsList[controlsList.length] = lotSplitButton;
							}
							
						}});

		  var analyticMainCell = new sap.ui.commons.layout.MatrixLayoutCell();
		  analyticMainCell.setColSpan(9);
		  analyticMainCell.setVAlign(sap.ui.commons.layout.VAlign.Top);
		
		  var mainPanel = new sap.ui.commons.Panel({showCollapseIcon: true});
		  mainPanel.setHeight("500px");
		  mainPanel.setWidth("1000px");
		  
		  
		    var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		    serverResponseMLC.setColSpan(2);
		    
		    serverResponseMLC.addContent(serverResponse);
		  
		  
		     viewName = "problem.base.shopfloor.Standard_Transactions"; 
			var view = sap.ui.view({viewName: viewName, type: sap.ui.core.mvc.ViewType.JS});
	     	mainPanel.removeAllContent(); 
	     	analyticMainCell.addContent(mainPanel);
	     	
	     	mainPanel.setTitle(new sap.ui.core.Title({text: "Standard_Transactions"}));
	       	mainPanel.addContent(view);			
	        analyticMainCell.removeAllContent();
	        layoutUnit.createRow(analyticMainCell);
	        layoutUnit.createRow(serverResponseMLC);
		
		return layoutUnit;
		
	
	

	}
});