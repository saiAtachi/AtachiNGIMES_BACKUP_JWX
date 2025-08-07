sap.ui.jsview(
				"com.atachi.base.shopfloor.BMR",
				{
					getControllerName : function() {
						return "com.atachi.base.shopfloor.BMR";
					},
					createContent : function(oController) {
							 unitHistoryCols = {
								"cols" : [
										{
											"ColumnName" : "BatchNo",
											"BindingAttribute" : "BatchNo",
											"width": "140px"
										},
										{
											"ColumnName" : "BomName",
											"BindingAttribute" : "BomKey/BomName",
											"width": "100px"
										},
										{
											"ColumnName" : "PartName",
											"BindingAttribute" : "PartKey/PartName",
											"width": "100px"
										},{
											"ColumnName" : "PartDescription",
											"BindingAttribute" : "PartKey/PartDescription",
											"width": "100px"
										},{
											"ColumnName" : "UOM",
											"BindingAttribute" : "UOM",
											"width": "50px"
										},{
											"ColumnName" : "ExpirationDate",
											"BindingAttribute" : "ExpirationDate",
											"width": "100px"
										},
										{
											"ColumnName" : "IngredientName",
											"BindingAttribute" : "IngredientName",
											"width": "100px"
										},
										{
											"ColumnName" : "RecommendedWeight",
											"BindingAttribute" : "RecommendedWeight",
											"width": "100px"
										},
										{
											"ColumnName" : "ActualWeight",
											"BindingAttribute" : "ActualWeight",
											"width": "100px"
										},
										{
											"ColumnName" : "EquipmentName",
											"BindingAttribute" : "EquipmentName",
											"width": "100px"
										},
										{
											"ColumnName" : "ReceivingBatchNumber",
											"BindingAttribute" : "ReceivingBatchNumber",
											"width": "100px"
										},
										{
											"ColumnName" : "Status",
											"BindingAttribute" : "Status",
											"width": "100px"
										}]
							};
						 
						 
						 var BMR_PRO = {								 
								BatchNo:true,BomKey : {BomName : true},
									PartKey : {PartName : true,PartDescription:true,UOM:true,ExpirationDate:true},IngredientName:true,RecommendedWeight:true,
									ActualWeight:true,EquipmentName:true,ReceivingBatchNumber:true,Status:true
								
							};
						
					
						var layout   		= null;
						var unitNumberLabel	= null;
						var unitNumberTF	= null;
						var unitTable       = null;					
						var ServerResponse  = null;
						layout = new sap.ui.commons.layout.MatrixLayout({
							layoutFixed : true,
							width : '1070px',
							columns : 6,
							widths : [ '100px', '160px', '160px', '160px',
									'160px', '160px']
						});						
						
						unitNumberLabel = new sap.ui.commons.Label({text : "Lot Number:"});					  
					    unitNumberTF  = new sap.ui.commons.TextField({});
					    var orderNumberTV = new sap.ui.commons.TextView().bindProperty("text","unitModelValue>/UnitKey/OrderItemObj/OrderKey/OrderNumber");
						var orderNumberTVLabel = new sap.ui.commons.Label({text : "Order Number :"});		
						var plannedCompletionDateTV = new sap.ui.commons.TextView().bindProperty("text","unitModelValue>/UnitKey/OrderItemObj/OrderKey/PlannedCompletionDate");
						var plannedCompletionDateTVLabel = new sap.ui.commons.Label({text : "Planned Completion Date:"});
						var rderItemNumberTV = new sap.ui.commons.TextView().bindProperty("text","unitModelValue>/UnitKey/OrderItemObj/OrderItemNumber");
						var rderItemNumberTVLabel = new sap.ui.commons.Label({text : "Order Item Number :"});
						
						//unitNumberTF.attachChange(function(){unitNumberBtn.setEnabled(true);});
						
					    unitNumberBtn  = new sap.ui.commons.Button({text:"Search",press:function()
					    {					    	
					    	        if(unitNumberTF.getValue()!=null &&unitNumberTF.getValue()!=''){
					    	        	ServerResponse.setText("");
					    	        	clearallFields();
						    			onSearchUnitNumber(unitNumberTF.getValue());
						    			onChangeUnitNumber(unitNumberTF.getValue());
						    	    }else	
						    	    {					    	    	
						    	    	  ServerResponse.setText("Please Enter the LotNumber.");
						    	    	  
						    	    }
						    	    	
					    }
						});
					    ServerResponse = new sap.ui.commons.TextView({
							design : sap.ui.commons.TextViewDesign.H5
					    });
					    
					  /*  var unitTable = sap.ui.getCore().byId("unitNumberSF");
						if (unitTable === undefined)*/
						unitTable =new sap.ui.table.DataTable(
						            {
						          	  width : '1050px',
						              selectionMode: sap.ui.table.SelectionMode.Single,
						              enableColumnReordering: true,
						              editable : true,
						              });				   
						
						 var historyModel = new sap.ui.model.json.JSONModel();
						 clearallFields();

							var conetentMLC = new sap.ui.commons.layout.MatrixLayoutCell();
							conetentMLC.setColSpan(10);

						
						 function clearallFields()
						 {		
							 //unitNumberBtn.setEnabled(false);
							 orderNumberTV.setText("");
							 rderItemNumberTV.setText("");
							 plannedCompletionDateTV.setText("");
							 ServerResponse.setText("");
							 unitTable.destroyNoData();
							 unitTable.clearSelection();	
							 historyModel.setData("");
							 sap.ui.getCore().setModel(historyModel,"unitModelValue");
							
						 }	
						 
						  function createPanelAndAddObject(panelDesc, contentObj) {
						    	var panel = new sap.ui.commons.Panel();
						    	panel.setTitle(new sap.ui.core.Title({
						    		text : panelDesc
						    	}));
						    	panel.addStyleClass("SP_EDHR_UnitHistoryTable");
						    	panel.removeAllContent();
						    	panel.addContent(contentObj);
						    	return panel;
						    }
					    function onChangeUnitNumber(unitNumber)
					    {
					    	 //layout.removeContent(serverResponseDT);
					    	// layout1.removeAllRows(); 
					    	// conetentMLC.removeContent(layout1);					    		
							// layout.removeRow(conetentMLC);
					    	 
					    	 //(unitNumberCellMLC);
							 var viewData = {};
							 viewData.EntityName  = "Weighing";
							 viewData.Match       = {BatchNo : unitNumber};
							 viewData.Projection  = BMR_PRO;
							 //viewData.TimeZone    = [{ColumnName :"CreationTime"}];
							 viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
							 viewData.schemaName = schemaPackName;
							 viewData.cdsName = cdsName;
							 viewData.schemaName = schemaPackName;
							 viewData.cdsName = cdsName;
							  		 $.ajax({
									type : "POST",
									url : "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
									contentType : "application/json",
									data : JSON.stringify(viewData),dataType : "json",
									beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalue) 
									{    
										/*if (unitDatavalue != null&& unitDatavalue.length > 0) {
											historyModel.setData(unitDatavalue[0]);
											sap.ui.getCore().setModel(historyModel,"unitModelValue");
										}else{
											ServerResponse.setText("Invalid Lot Number.");
										}*/
										 var unitHistoryModel = new sap.ui.model.json.JSONModel();
										console.log("unitDatavalue",unitDatavalue);
										unitHistoryModel.setData({rowvalue : unitDatavalue,unitHistoryCols: unitHistoryCols});
										unitTable.setModel(unitHistoryModel);
										unitTable.bindAggregation(
														"columns",
														"/unitHistoryCols/cols",
														function(sId,oContext) {
															var textTV = new sap.ui.commons.TextView();
															var bindString = oContext.getProperty("BindingAttribute");
															var bindwidth = oContext.getProperty("width");
															return new sap.ui.table.Column(sId,
															{	
																label : "{ColumnName}",template : textTV.bindText(bindString),width:bindwidth,
																sortProperty : bindString,filterProperty : bindString												
															});
														});
										unitTable.bindRows("/rowvalue");
										
								},error : function(response) {
									console.log("Request Failed==>",response);
									if (response.responseText.indexOf('<html>') == -1)
										ServerResponse.setText(JSON.stringify(response.responseText));
									else
										ServerResponse.setText("Invalid Service Name");
								
					           }
							
							}); 
							  		 
							  		
							  		 

					    }
					    
					    
					    var UNIT_HISTORY_PRO = {
								UnitKey:{UnitNumber:true,OrderItemObj : {OrderItemNumber : true,
									OrderKey : {OrderNumber : true,PlannedCompletionDate : true,
									}}}								
								
							};
					    
					    
					    function onSearchUnitNumber(unitNumber)
					    {
					    	
							 var viewData = {};
							 viewData.EntityName  = "UnitHistory";
							 viewData.Match       = {UnitKey:{UnitNumber: unitNumber}};
							 viewData.Projection  = UNIT_HISTORY_PRO;
							 viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
							 viewData.schemaName = schemaPackName;
							 viewData.cdsName = cdsName;
							  		 $.ajax({
									type : "POST",
									url : "/"+schemaPackName+"/xsds/shopfloor/SelectByQuerySumService.xsjs",
									contentType : "application/json",
									data : JSON.stringify(viewData),dataType : "json",
									beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalue) 
									{    
										if (unitDatavalue != null&& unitDatavalue.length > 0) {
											historyModel.setData(unitDatavalue[0]);
											sap.ui.getCore().setModel(historyModel,"unitModelValue");
										}else{
											ServerResponse.setText("Invalid Lot Number.");
										}
										
								},error : function(response) {
									console.log("Request Failed==>",response);
									if (response.responseText.indexOf('<html>') == -1)
										ServerResponse.setText(JSON.stringify(response.responseText));
									else
										ServerResponse.setText("Invalid Service Name");
								
					           }
							
							}); 
							  		 
							  		
							  		 

					    }

					    layout.createRow(unitNumberLabel,unitNumberTF,unitNumberBtn);	
					    layout.createRow(orderNumberTVLabel, orderNumberTV,rderItemNumberTVLabel, rderItemNumberTV,plannedCompletionDateTVLabel,plannedCompletionDateTV);
						var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						serverResponseMLC.setColSpan(6);
						serverResponseMLC.addContent(ServerResponse);
						layout.createRow(serverResponseMLC);
												
					    var unitNumberCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
					    unitNumberCellMLC.setColSpan(10);
					    unitNumberCellMLC.addContent(createPanelAndAddObject("Batch Manufacturing Record", unitTable));
						layout.createRow(unitNumberCellMLC);						
						
									
					
							
						return layout;
					}
				});