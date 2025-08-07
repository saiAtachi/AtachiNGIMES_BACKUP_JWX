sap.ui
		.jsview(
				"problem.base.shopfloor.BMR",
				{
					getControllerName : function() {
						return "problem.base.shopfloor.BMR";
					},
					createContent : function(oController) {
						
						 var lotSplittedCols =null;
						 var lossGainCols 	 =null;
						 var unitHistoryCols =null;		
						 var lothistoryPrint=null;
						 var serializedLotPrint=null;
						 var lotlgPrint=null;
						 var lotsplitPrint=null;
						 var serializedLotCols =null;
						 var lotAllObject=[];
						 unitHistoryCols = {
								"cols" : [
										{
											"ColumnName" : "Creation Time",
											"BindingAttribute" : "CreationTime",
											"width": "170px"
										},
										{
											"ColumnName" : "Equipment Name",
											"BindingAttribute" : "Transactions/EquipmentName",
											"width": "150px"
										},
										{
											"ColumnName" : "Production Line",
											"BindingAttribute" : "Transactions/ProductionLine",
											"width": "100px"
										},
										{
											"ColumnName" : "Unit Status",
											"BindingAttribute" : "Status",
											"width": "100px"
										},
										{
											"ColumnName" : "Operation Name",
											"BindingAttribute" : "CurrentOperationName",
											"width": "130px"
										},
										{
											"ColumnName" : "QtyCreated",
											"BindingAttribute" : "QtyCreated",
											"width": "75px"
										},
										{
											"ColumnName" : "QtyStarted",
											"BindingAttribute" : "QtyStarted",
											"width": "75px"
										},
										{
											"ColumnName" : "QtyCompleted",
											"BindingAttribute" : "QtyCompleted",
											"width": "75px"
										},
										{
											"ColumnName" : "Employee Name",
											"BindingAttribute" : "Transactions/EmployeeId",
											"width": "130px"
										},
										{
											"ColumnName" : "ESignature By",
											"BindingAttribute" : "ESignature",
												"width": "100px"
										}, ]
							};
						 
						 
						 weighingHistoryCols = {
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
							 
							 
						 serializedLotCols = {
									"cols" : [
									          {
										        	"ColumnName" : "LotNumber",
													"BindingAttribute" : "UnitKey/UnitNumber"  ,
													"width": "130px"
										        },{
										        	"ColumnName" : "ProcessedAs",
													"BindingAttribute" : "ProcessedAs"  ,
													"width": "130px"
										        },
											{
												"ColumnName" : "Creation Time",
												"BindingAttribute" : "CreationTime",
												"width": "150px"
											},
											{
												"ColumnName" : "Equipment Name",
												"BindingAttribute" : "Transactions/EquipmentName",
												"width": "100px"
											},
											{
												"ColumnName" : "Production Line",
												"BindingAttribute" : "Transactions/ProductionLine",
												"width": "130px"
											},
											{
												"ColumnName" : "Unit Status",
												"BindingAttribute" : "Status",
												"width": "100px"
											},
											{
												"ColumnName" : "Operation Name",
												"BindingAttribute" : "CurrentOperationName",
												"width": "130px"
											},
											{
												"ColumnName" : "QtyCreated",
												"BindingAttribute" : "QtyCreated",
												"width": "75px"
											},
											{
												"ColumnName" : "QtyStarted",
												"BindingAttribute" : "QtyStarted",
												"width": "75px"
											},
											{
												"ColumnName" : "QtyCompleted",
												"BindingAttribute" : "QtyCompleted",
												"width": "75px"
											},
											{
												"ColumnName" : "Employee Name",
												"BindingAttribute" : "Transactions/EmployeeId",
												"width": "130px"
											} ]
								};
						lotSplittedCols = {
								"cols" : [
								        {
								        	"ColumnName" : "LotNumber",
											"BindingAttribute" : "UnitKey/UnitNumber"  ,
											"width": "130px"
								        },
										{
											"ColumnName" : "ChildLotNumber",
											"BindingAttribute" : "ChildLotNumber",
											"width": "140px"
													
										},{
											"ColumnName" : "ChildSequence",
											"BindingAttribute" : "ChildSequence",
											"width": "100px"									
										},						
										{
											"ColumnName" : "SplitLevel",
											"BindingAttribute" : "SplitLevel",
											"width": "100px"
										},
										{
											"ColumnName" : "MergedWithParent",
											"BindingAttribute" : "MergedWithParent",
											"width": "130px"
										},
										{
											"ColumnName" : "LotQuantity",
											"BindingAttribute" : "LotQuantity",
										    "width": "100px"
										},
										{
											"ColumnName" : "Ancestor",
											"BindingAttribute" : "Ancestor",
											"width": "100px"
										}
										,
										{
											"ColumnName" : "SplitAtOperation",
											"BindingAttribute" : "SplitAtOperation",
											"width": "130px"
										},
										{
											"ColumnName" : "MergedAtOperation",
											"BindingAttribute" : "MergedAtOperation",
											"width": "130px"
										},
										{
											"ColumnName" : "EqualSplit",
											"BindingAttribute" : "EqualSplit",
											"width": "100px"						
										},]
							};
						
						lossGainCols = {
								"cols" : [
								        {
								        	"ColumnName" : "LotNumber",
											"BindingAttribute" : "LotNumber"  ,
											"width": "130px"
								        },
										{
											"ColumnName" : "OperationName",
											"BindingAttribute" : "OperationName",
											"width": "140px"
													
										},{
											"ColumnName" : "UserName",
											"BindingAttribute" : "UserName",
											"width": "100px"									
										},						
										{
											"ColumnName" : "ContextKey",
											"BindingAttribute" : "ContextKey/ContextId",
											"width": "75px"
										},
										{
											"ColumnName" : "Loss",
											"BindingAttribute" : "Loss",
											"width": "50px"
										},
										{
											"ColumnName" : "Gain",
											"BindingAttribute" : "Gain",
										    "width": "50px"
										},
										{
											"ColumnName" : "ReasonCodeName",
											"BindingAttribute" : "ReasonCodeName",
											"width": "130px"
										}
										,
										{
											"ColumnName" : "AdjustmentDate",
											"BindingAttribute" : "AdjustmentDate",
											"width": "130px"
										},
										{
											"ColumnName" : "CurrentQuantity",
											"BindingAttribute" : "CurrentQuantity",
											"width": "130px"
										},
										{
											"ColumnName" : "OriginalQuantity",
											"BindingAttribute" : "OriginalQuantity",
											"width": "130px"						
										},]
							}
						
						
						 var getContent =[];
						// var removeContent =[];
						var UNIT_HISTORY_PRO = {
								UnitKey:{UnitNumber:true,OrderItemObj : {OrderItemNumber : true,
									OrderKey : {OrderNumber : true,PlannedCompletionDate : true,
									}}},
									
								CurrentOperationName : true,
								QtyCreated : true,
								QtyStarted : true,
								QtyCompleted : true,
								WorkFlowName : true,
								UnitHistoryKey : true,
								Status : true,
								ESignature : true,
								CreationTime : true,
								ProcessedAs: true, 
								SelfProcessingAllowed:true, 
								Transactions : {
									EmployeeId : true,
									EquipmentName : true,
									ProductionLine : true,
									
								}
							};
						
						var UNIT_HISTORY_PRODUCTION = {
								UnitKey:{UnitNumber:true,OrderItemObj : {OrderItemNumber : true,
									OrderKey : {OrderNumber : true,PlannedCompletionDate : true,
									}}},
									
								CurrentOperationName : true,
								QtyCreated : true,
								QtyStarted : true,
								QtyCompleted : true,
								WorkFlowName : true,
								//UnitHistoryKey : true,
								Status : true,
								//ESignature : true,
								CreationTime : true,
								ProcessedAs: true, 
								SelfProcessingAllowed:true, 
								Transactions : {
									EmployeeId : true,
									EquipmentName : true,
									ProductionLine : true,
									
								}
							};
						var layout    =null;
						var layout1    =null;
						var unitNumberLabel	= null;
						var unitNumberTF	= null;
						var lossGainTable   = null;
						var lotSplitTable   = null;
						var unitTable       = null;
						var lotSerilizationStatusTable = null;
						var ServerResponse  = null;
						layout = new sap.ui.commons.layout.MatrixLayout({
							layoutFixed : true,
							width : '1070px',
							columns : 6,
							widths : [ '100px', '160px', '160px', '160px',
									'160px', '160px']
						});
						layout1 = new sap.ui.commons.layout.MatrixLayout({
							layoutFixed : true,
							width : '1070px',
							columns : 6,
							widths : [ '100px', '160px', '160px', '160px',
									'160px', '160px']
						});
						
						
						unitNumberLabel = new sap.ui.commons.Label({
							text : "Lot Number:"
						});
					  
					    unitNumberTF  = new sap.ui.commons.TextField({});
					    var orderNumberTV = new sap.ui.commons.TextView().bindProperty("text","unitModelValue>/UnitKey/OrderItemObj/OrderKey/OrderNumber");
						var orderNumberTVLabel = new sap.ui.commons.Label({
							text : "Order Number :"
						});
		
						var plannedCompletionDateTV = new sap.ui.commons.TextView().bindProperty("text","unitModelValue>/UnitKey/OrderItemObj/OrderKey/PlannedCompletionDate");
						var plannedCompletionDateTVLabel = new sap.ui.commons.Label(
								{
									text : "Planned Completion Date :"
								});
		
						var rderItemNumberTV = new sap.ui.commons.TextView().bindProperty("text","unitModelValue>/UnitKey/OrderItemObj/OrderItemNumber");
						var rderItemNumberTVLabel = new sap.ui.commons.Label({
							text : "Order Item Number :"
						});
						
						//unitNumberTF.attachChange(function(){unitNumberBtn.setEnabled(true);});
						
					    unitNumberBtn  = new sap.ui.commons.Button({text:"Search",press:function()
					    	{					    	
					    	        if(unitNumberTF.getValue()!=null &&unitNumberTF.getValue()!=''){
					    	        	 ServerResponse.setText("");
						    			clearallFields();
						    			/*for(var i=0;i<removeContent.length;i++){
						    				sap.ui.getCore().byId(removeContent[i]).destroy();
						    			}
						    			removeContent=[];*/
						    			unitNumberBtn.setEnabled(false);
						    			getContent=[];
							    	    onChangeUnitNumber(unitNumberTF.getValue());
						    	    }else						    	    	
						    	    	  ServerResponse.setText("Please Enter the Lot Number.");
						    	    	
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
						lotSerilizationStatusTable = new sap.ui.table.DataTable(
					            {
						          	  width : '1050px',
						              selectionMode: sap.ui.table.SelectionMode.Single,
						              enableColumnReordering: true,
						              editable : true,
						              });	
						
						lotSplitTable =new sap.ui.table.DataTable(
						            {
						          	  width : '1050px',
						              selectionMode: sap.ui.table.SelectionMode.Single,
						              enableColumnReordering: true,
						              editable : true,
						              });

						lossGainTable =new sap.ui.table.DataTable(
						            {
						          	  width : '1050px',
						              selectionMode: sap.ui.table.SelectionMode.Single,
						              enableColumnReordering: true,
						              editable : true,
						              });
						
						weighingTable =new sap.ui.table.DataTable(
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
							 lossGainTable.destroyNoData();
							 lossGainTable.clearSelection();
							 lotSplitTable.destroyNoData();
							 lotSplitTable.clearSelection();
							 unitTable.destroyNoData();
							 unitTable.clearSelection();	
							 historyModel.setData("");
							 sap.ui.getCore().setModel(historyModel,"unitModelValue");
							
						 }	
						 
					    function onChangeUnitNumber(unitNumber)
					    {
					    	 //layout.removeContent(serverResponseDT);
					    	 layout1.removeAllRows(); 
					    	 conetentMLC.removeContent(layout1);					    		
							 layout.removeRow(conetentMLC);
					    	 
					    	 //(unitNumberCellMLC);
							 var viewData = {};
							 viewData.EntityName  = "UnitHistory";
							 viewData.Match       = {UnitKey : {UnitNumber : unitNumber}};
							 viewData.Projection  = UNIT_HISTORY_PRO;
							 viewData.TimeZone    = [{ColumnName :"CreationTime"}];
							 viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
							  		 $.ajax({
									type : "POST",
									url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
									contentType : "application/json",
									data : JSON.stringify(viewData),dataType : "json",
									beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalue) 
									{    
										unitNumberBtn.setEnabled(true);
										lothistoryPrint=unitDatavalue;
										if (unitDatavalue != null&& unitDatavalue.length > 0) {
											//unitKey = unitDatavalue[0].UnitKey;
											historyModel.setData(unitDatavalue[0]);
											sap.ui.getCore().setModel(historyModel,"unitModelValue");
										}else{
											ServerResponse.setText("Invalid Lot Number.");
										}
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
							  		 
							  		 var weighingData = {};
									 weighingData.EntityName  = "Weighing";
									 weighingData.Match       = {BatchNo : unitNumber};
									 weighingData.Projection  = BMR_PRO;
									 //viewData.TimeZone    = [{ColumnName :"CreationTime"}];
									 weighingData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
									  		 $.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
											contentType : "application/json",
											data : JSON.stringify(weighingData),dataType : "json",
											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalue) 
											{ 
												var weighingHistoryModel = new sap.ui.model.json.JSONModel();
												weighingHistoryModel.setData({rowvalue : unitDatavalue,weighingHistoryCols: weighingHistoryCols});
												weighingTable.setModel(weighingHistoryModel);
												weighingTable.bindAggregation(
																"columns",
																"/weighingHistoryCols/cols",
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
												weighingTable.bindRows("/rowvalue");
												
										},error : function(response) {
											console.log("Request Failed==>",response);
											if (response.responseText.indexOf('<html>') == -1)
												ServerResponse.setText(JSON.stringify(response.responseText));
											else
												ServerResponse.setText("Invalid Service Name");
										
							           }
									
									}); 
									  		 
							  		 

								var lotSplit = {};
								lotSplit.EntityName = "LotContents";
								 if(unitNumber!=null)
									 if(unitNumber.split("_").length>1)
										 lotSplit.Match      = {UnitKey : {UnitNumber : unitNumber}};
									 else
										 lotSplit.Match      = {Ancestor : unitNumber};
								         lotSplit.Projection = {UnitKey:{UnitNumber:true},ChildLotNumber:true, ChildSequence:true,SplitLevel:true,MergedWithParent:true,LotQuantity:true,Ancestor:true,SplitAtOperation:true,
										 MergedAtOperation:true,EqualSplit:true};
									  		 $.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
											contentType : "application/json",
											data : JSON.stringify(lotSplit),dataType : "json",
											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalue1) 
											{  	
												
												lotsplitPrint=unitDatavalue1;
												var lotSplitModel = new sap.ui.model.json.JSONModel();
												lotSplitModel.setData({rowvalue : unitDatavalue1,lotSplittedCols: lotSplittedCols});
												lotSplitTable.setModel(lotSplitModel);
												lotSplitTable.bindAggregation(
																"columns",
																"/lotSplittedCols/cols",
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
												lotSplitTable.bindRows("/rowvalue");
												getContent=[];
												getContent[getContent.length]= unitNumber;
												if(unitDatavalue1.length>0){
													for(var i=0;i<unitDatavalue1.length;i++){
														console.log("unitDatavalue1[i].ChildLotNumber",getContent);
														console.log("unitDatavalue1[i].ChildLotNumber",unitDatavalue1[i].ChildLotNumber);
														childData(unitDatavalue1[i].ChildLotNumber);
														//removeContent[removeContent.length]=unitDatavalue1[i].ChildLotNumber+"_1";
														getContent[getContent.length]=unitDatavalue1[i].ChildLotNumber;
}
													
													synchroizedData(getContent);													
													
												}
												else
													synchroizedData(getContent);
											},error : function(response) {
												console.log("Request Failed==>",response);
												if (response.responseText.indexOf('<html>') == -1)
													ServerResponse.setText(JSON.stringify(response.responseText));
												else
													ServerResponse.setText("Invalid Service Name");
													
													
													
												}
											});
									  		 }
									  		function synchroizedData(getContent){
									  			console.log("getContent",getContent);
									  		
													 var serializedData = {};
											  		 serializedData.EntityName  = "RuntimeUnitStatus";
											  		 serializedData.Condition   = [{ColumnName : "ProcessedAs",Value :getContent}];
											  		 serializedData.TimeZone    = [{ColumnName :"PlannedCompletionDate"},{ColumnName :"CreationTime"}];
											  		 serializedData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
											  		 serializedData.Projection  = UNIT_HISTORY_PRODUCTION;
													  		 $.ajax({
															type : "POST",
															url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
															contentType : "application/json",
															data : JSON.stringify(serializedData),dataType : "json",
															beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(serilizedDatavalue) 
															{  
																serializedLotPrint=serilizedDatavalue;
																 var serializedHistoryModel = new sap.ui.model.json.JSONModel();
																console.log("unitDatavalue",serilizedDatavalue);
																serializedHistoryModel.setData({rowvalue : serilizedDatavalue,serializedLotCols: serializedLotCols});
																
																lotSerilizationStatusTable.setModel(serializedHistoryModel);
																lotSerilizationStatusTable.bindAggregation(
																				"columns",
																				"/serializedLotCols/cols",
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
																lotSerilizationStatusTable.bindRows("/rowvalue");
																
														},error : function(response) {
															console.log("Request Failed==>",response);
															if (response.responseText.indexOf('<html>') == -1)
																ServerResponse.setText(JSON.stringify(response.responseText));
															else
																ServerResponse.setText("Invalid Service Name");
														
											           }
													
													}); 
												
												
													var lotGain = {};											
													lotGain.EntityName  = "LotLossGain";
													lotGain.Condition = [{ColumnName : "LotNumber",Value :getContent}];
													//lotGain.Condition   = {LotNumber: removeContent};
													lotGain.Projection  = {LotNumber:true,OperationName:true,UserName:true,ContextKey:{ContextId:true},Loss:true,Gain:true,ReasonCodeName:true,AdjustmentDate:true,CurrentQuantity:true,OriginalQuantity:true};
														 $.ajax({
																type : "POST",
																url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
																contentType : "application/json",
																data : JSON.stringify(lotGain),dataType : "json",
																beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalue2) 
																{    
																	lotlgPrint=unitDatavalue2;
																	var lotGainLossModel = new sap.ui.model.json.JSONModel();
																	lotGainLossModel.setData({rowvalue : unitDatavalue2,lossGainCols: lossGainCols});
																	lossGainTable.setModel(lotGainLossModel);
																	lossGainTable.bindAggregation(
																					"columns",
																					"/lossGainCols/cols",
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
																	lossGainTable.bindRows("/rowvalue");
												},error : function(response) {
											console.log("Request Failed==>",response);
											if (response.responseText.indexOf('<html>') == -1)
												ServerResponse.setText(JSON.stringify(response.responseText));
											else
												ServerResponse.setText("Invalid Service Name");
										
							           }									
									});  	
									  		}

					    function childData(unitNumber)
					    { 
					    	serverResponseDT = new sap.ui.commons.layout.MatrixLayoutCell();
					    	var consumptionTable = new sap.ui.table.DataTable(
									   	{       visibleRowCount : 5,
											        width : '1050px',
													selectionMode : sap.ui.table.SelectionMode.Single,
													editable : true,
									     });	
						     var viewData = {};
							 viewData.EntityName  = "UnitHistory";
							 viewData.Match       = {UnitKey : {UnitNumber : unitNumber}};
							 viewData.Projection  = UNIT_HISTORY_PROJECTION;
							 viewData.TimeZone    = [{ColumnName :"CreationTime"}];
							 viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
							  		 $.ajax({
									type : "POST",
								url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
								contentType : "application/json",
								data : JSON.stringify(viewData),dataType : "json",
								beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalue) 
								{    
									var unitHistoryModel = new sap.ui.model.json.JSONModel();
								
									unitHistoryModel.setData({rowvalue : unitDatavalue,unitHistoryCols: unitHistoryCols});
									
									var printLot={};
								
									printLot.Rows=unitDatavalue;
									lotAllObject[lotAllObject.length]=printLot;
									console.log("lot Print data",lotAllObject);
									consumptionTable.setModel(unitHistoryModel);
									consumptionTable.bindAggregation(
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
									consumptionTable.bindRows("/rowvalue");									
									serverResponseDT.setColSpan(10);
									serverResponseDT.addContent(createPanelAndAddObject(unitNumber+"/ChildLotHistory",consumptionTable));
									layout1.createRow(serverResponseDT);
									conetentMLC.addContent(layout1);
									layout.createRow(conetentMLC);
									
							},error : function(response) {
								console.log("Request Failed==>",response);
								if (response.responseText.indexOf('<html>') == -1)
									ServerResponse.setText(JSON.stringify(response.responseText));
								else
									ServerResponse.setText("Invalid Service Name");
							
				           }
						
						}); 
					    }
					    
					    function createPanel(panelDesc,panelId ,contentObj) {
					    	var panel = new sap.ui.commons.Panel(panelId);
					    	panel.setTitle(new sap.ui.core.Title({
					    		text : panelDesc
					    	}));
					    	panel.addStyleClass("SP_EDHR_UnitHistoryTable");
					    	panel.removeAllContent();
					    	panel.addContent(contentObj);
					    	return panel;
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
					    
					    
					    var lothistoryButton = new sap.ui.commons.Button({
							text : "Print",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : function(){
								var lothistoryData=null;
								var lotsplitData=null;
								var lotlgData=null;
								var SerializedLotData=null;
								 lothistoryData=lothistoryPrint;
								 lotsplitData=lotsplitPrint;
								 lotlgData=lotlgPrint;
								 SerializedLotData=serializedLotPrint;			 
								var	lotNumber=unitNumberTF.getValue();  
								var	orderNumber=orderNumberTV.getText(); 
								var	orderItemNumber=rderItemNumberTV.getText(); 
								var	pcDate=plannedCompletionDateTV.getText(); 
								 var sOption="toolbar=yes,location=yes,directories=yes,menubar=yes,";
							      sOption+="scrollbars=yes,width=1000,height=800,left=25,top=25";
							    
							  
							     winprint=window.open("","NGIMES",sOption);
							     
							      winprint.document.write("<html>");
							      winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}</style>");
							   	winprint.document.write("</head>");
							      
							      winprint.document.write("<body>");
							    
							      winprint.document.write('<input type="button" value="PRINT PAGE" onclick="window.focus();window.print();window.close();" />');
							  
							      winprint.document.write('<center><h2 style="font-family:Arial;">Lot History Report</h2></center>');
							     
							      winprint.document.write("<table ><tr><td>Lot Number       </td><td>:"+lotNumber+"</td></tr>" +
							      		"<tr><td>Order Number       </td><td>:"+orderNumber+"</td></tr>" +
							      				"<tr><td>Order Item Number       </td><td>:"+orderItemNumber+"</td></tr>" +
							      						"<tr><td>Planned Completion Date  </td><td>:"+pcDate+"</td></tr>");
							  
							    //Start  Lot History Print  //
							
							     
							      
							    var table1=
							   		"<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
							   		"<tr><h3>Lot History</h3><tr>" +
							   		"<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Production Line</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Status</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Name</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCreated</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyStarted</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCompleted</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operator Name</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ESignature By</th>" +
							   	
							     		"</tr>";
							    for(var windex=0;windex<lothistoryData.length;windex++){
							   	 table1+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(windex+1)+"</td>" +
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lothistoryData[windex].CreationTime)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lothistoryData[windex].Transactions.EquipmentName)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lothistoryData[windex].Transactions.ProductionLine)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lothistoryData[windex].Status)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lothistoryData[windex].CurrentOperationName)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lothistoryData[windex].QtyCreated)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lothistoryData[windex].QtyStarted)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lothistoryData[windex].QtyCompleted)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lothistoryData[windex].Transactions.EmployeeId)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lothistoryData[windex].ESignature)+'</td>'+
							     		'</tr>';
							   	 
							      }
							    winprint.document.write('</table>');
							    
							    
							    
							    //Start Serialized Lot History Print  //
								   
							     
							      
							    var table5=
							   		"<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
							   		"<tr><h3>Lot Serilization History</h3><tr>" +
							   		"<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>LotNumber</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ChildLotNumber</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Production Line</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Status</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Name</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCreated</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyStarted</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCompleted</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Name</th>" +
							   		//"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ESignature By</th>" +
							   	
							     		"</tr>";
							    
							    
							    
							    for(var windex=0;windex<SerializedLotData.length;windex++){
							   	 table5+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(windex+1)+"</td>" +
							   	 		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(SerializedLotData[windex].UnitKey.UnitNumber)+'</td>'+
							   	 		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(SerializedLotData[windex].ProcessedAs)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(SerializedLotData[windex].CreationTime)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(SerializedLotData[windex].Transactions.EquipmentName)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(SerializedLotData[windex].Transactions.ProductionLine)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(SerializedLotData[windex].Status)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(SerializedLotData[windex].CurrentOperationName)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(SerializedLotData[windex].QtyCreated)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(SerializedLotData[windex].QtyStarted)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(SerializedLotData[windex].QtyCompleted)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(SerializedLotData[windex].Transactions.EmployeeId)+'</td>'+
							     		//"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(SerializedLotData[windex].ESignature)+'</td>'+
							     		'</tr>';
							   	 
							      }
							    winprint.document.write('</table>');
							    
							    
			  //Start  Lot Split Print //
							
							    var table2=
							   		"<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
							   		"<tr><h3>Lot Split</h3></tr>" +
							   		"<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>UnitNumber</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ChildLotNumber</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ChildSequence</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>SplitLevel</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>MergedWithParent</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>LotQuantity</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Ancestor</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>SplitAtOperation</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>MergedAtOperation</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>EqualSplit</th>" +
							     		"</tr>";
							    for(var windex=0;windex<lotsplitPrint.length;windex++){
							   	 table2+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(windex+1)+"</td>" +
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotsplitPrint[windex].UnitKey.UnitNumber)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotsplitPrint[windex].ChildLotNumber)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotsplitPrint[windex].ChildSequence)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotsplitPrint[windex].SplitLevel)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotsplitPrint[windex].MergedWithParent)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotsplitPrint[windex].LotQuantity)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotsplitPrint[windex].Ancestor)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotsplitPrint[windex].SplitAtOperation)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotsplitPrint[windex].MergedAtOperation)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotsplitPrint[windex].EqualSplit)+'</td>'+
							     		'</tr>';
							   	 
							      }
							    winprint.document.write('</table>');
							    
							  //Start  Lot Loss/Gain Print //
							    var table3=
							   		"<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
							   		"<tr><h3>Lot Loss/Gain</h3></tr>" +
							   		"<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>LotNumber</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>OperationName</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>UserName</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ContextKey</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Loss</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Gain</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ReasonCodeName</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>AdjustmentDate</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>CurrentQuantity</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>OriginalQuantity</th>" +
							   	
							     		"</tr>";
							    for(var windex=0;windex<lotlgData.length;windex++){
							   	 table3+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(windex+1)+"</td>" +
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotlgData[windex].LotNumber)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotlgData[windex].OperationName)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotlgData[windex].UserName)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotlgData[windex].ContextKey.ContextId)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotlgData[windex].Loss)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotlgData[windex].Gain)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotlgData[windex].ReasonCodeName)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotlgData[windex].AdjustmentDate)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotlgData[windex].CurrentQuantity)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(lotlgData[windex].OriginalQuantity)+'</td>'+
							     		'</tr>';
							   	 
							      }
							    winprint.document.write('</table>');
							    
							   
								
							    //Start  Unit History Table Print  // 
							  
					              var table4="<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" ;
					            				
					            
					              
					              for(var childlotIndex=0;childlotIndex<lotsplitData.length;childlotIndex++){
					    	
					    				table4+="<p>"+lotsplitData[childlotIndex].ChildLotNumber+"/ChildLotHistory</p>";  	
					    				table4+=	"<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
										 
										   		"<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" +
										   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Creation Time</th>" +
										   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Equipment Name</th>" +
										   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Production Line</th>" +
										   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Status</th>" +
										   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Name</th>" +
										   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCreated</th>" +
										   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyStarted</th>" +
										   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCompleted</th>" +
										   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operator Name</th>" +
										   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ESignature By</th>" +
										   	
										     		"</tr>";
					    				
							        	  for (var lotindex = 0; lotindex<lotAllObject.length; lotindex++) {
							        		  var row=lotAllObject[lotindex].Rows;
							        		for (var uindex = 0; uindex<row.length; uindex++) {
							        		  if(lotsplitData[childlotIndex].ChildLotNumber==row[uindex].UnitKey.UnitNumber){
							        			 for (var uindex = 0; uindex<row.length; uindex++) {
							        				table4+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(uindex+1)+"</td>" +
						            					"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(row[uindex].CreationTime)+'</td>'+
						            					"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(row[uindex].Transactions.EquipmentName)+'</td>'+	
						            					"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(row[uindex].Transactions.ProductionLine)+'</td>'+
						            					"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(row[uindex].Status)+'</td>'+
						            					"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(row[uindex].CurrentOperationName)+'</td>'+
						            					"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(row[uindex].QtyCreated)+'</td>'+
						            					"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(row[uindex].QtyStarted)+'</td>'+
						            					"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(row[uindex].QtyCompleted)+'</td>'+
						            					"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(row[uindex].Transactions.EmployeeId)+'</td>'+
						            					"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(row[uindex].ESignature)+'</td>'+
						            					"</tr>";
						            		 		
							        	  }
							        		  table4+="</table>";
							        		  }
							        		  
							        	  }
							        		  
							        	  }
							        	
							            	 
					              }
							    winprint.document.write('</table>');
							    
							    
							    winprint.document.write(table1+table5+table2+table3+table4);
							    
							    winprint.document.write('</body></html>');
							   
							 
							    winprint.window.stop();
							   
							 
								
							}
						});
					    
					    
					    
					    layout.createRow(unitNumberLabel,unitNumberTF,unitNumberBtn,"",lothistoryButton);	
					    layout.createRow(orderNumberTVLabel, orderNumberTV,rderItemNumberTVLabel, rderItemNumberTV,plannedCompletionDateTVLabel,plannedCompletionDateTV);
						var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						serverResponseMLC.setColSpan(6);
						serverResponseMLC.addContent(ServerResponse);
						layout.createRow(serverResponseMLC);
												
					    var unitNumberCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
					    unitNumberCellMLC.setColSpan(10);
					    unitNumberCellMLC.addContent(createPanelAndAddObject("Lot History", unitTable));
						layout.createRow(unitNumberCellMLC);						
						
						
						var weighingCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						weighingCellMLC.setColSpan(10);
						weighingCellMLC.addContent(createPanelAndAddObject("Weighing History", weighingTable));
						layout.createRow(weighingCellMLC);
						
						
					    var serilizationCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
					    serilizationCellMLC.setColSpan(10);
					    serilizationCellMLC.addContent(createPanelAndAddObject("Lot Serialization History", lotSerilizationStatusTable));
						layout.createRow(serilizationCellMLC);
						
						var lotSplitCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						lotSplitCellMLC.setColSpan(10);
						lotSplitCellMLC.addContent(createPanelAndAddObject("Lot Split", lotSplitTable));
						layout.createRow(lotSplitCellMLC);		
												
						var lossGainCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						lossGainCellMLC.setColSpan(10);
						lossGainCellMLC.addContent(createPanelAndAddObject("Lot Loss/Gain", lossGainTable));
						layout.createRow(lossGainCellMLC);				
					
							
						return layout;
					}
				});