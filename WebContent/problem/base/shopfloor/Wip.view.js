sap.ui.jsview(
				"problem.base.shopfloor.Wip",
				{

					getControllerName : function() {
						return "problem.base.shopfloor.Wip";
					},

					createContent : function(oController) {
						var wipPrint=null;
						var layoutUnit = new sap.ui.commons.layout.MatrixLayout(
								{
									layoutFixed : true,
									width : '1070px',
									columns : 10,
									widths : [ '110px', '160px', '160px',
											'80px', '100px', '100px', '100px',
											'100px', '90px', '80px' ],
											
								});		
						//var time = UTCTOLOCAL(TO_TIMESTAMP(CreationTime, 'EST'));
						var UNIT_STATUS_PROJECTION = {
								CurrentOperationName : true,
								QtyCreated : true,
								QtyStarted : true,
								WorkFlowName : true,
								UnitStatusKey : true,
								Status : true,
								CreationTime:true,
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
									EmployeeId : true,
									
								}
							};
						var unitHistoryCols =null;		
						 unitHistoryCols = {
								"cols" : [
										{
											"ColumnName" : "UnitNumber",
											"BindingAttribute" : "UnitKey/UnitNumber",
											"width": "150px"
										},
										{
											"ColumnName" : "OrderNumber",
											"BindingAttribute" : "UnitKey/OrderItemObj/OrderKey/OrderNumber",
											"width": "120px"
										},
										{
											"ColumnName" : "OrderItemNumber",
											"BindingAttribute" : "UnitKey/OrderItemObj/OrderItemNumber",
											"width": "130px"
										},
										{
											"ColumnName" : "Unit Status",
											"BindingAttribute" : "Status",
											"width": "110px"
										},
										{
											"ColumnName" : "PlannedCompletionDate",
											"BindingAttribute" : "UnitKey/OrderItemObj/OrderKey/PlannedCompletionDate",
											"width": "150px"
										},
										{
											"ColumnName" : "Operation Name",
											"BindingAttribute" : "CurrentOperationName",
											"width": "110px"
										},
										{
											"ColumnName" : "QtyCreated",
											"BindingAttribute" : "QtyCreated",
											"width": "50px"
										},
										{
											"ColumnName" : "QtyStarted",
											"BindingAttribute" : "QtyStarted",
											"width": "50px"
										},
										{
											"ColumnName" : "Employee Id",
											"BindingAttribute" : "Transactions/EmployeeId",
											"width": "75px"
										} ]
							};
						
						var unitNumberLabel	= null;
						var unitNumberTF	= null;
						var unitNumberBtn   = null;
						var ServerResponse  = null;
						
						unitNumberLabel = new sap.ui.commons.Label({
							text : "Unit Number:"
						});					  
					    unitNumberTF  = new sap.ui.commons.TextField({							
						});		
					    
					   // jQuery.sap.require("sapui6.ui.commons.NumberField");
		               // var oNumberField = new sapui6.ui.commons.NumberField();
					    
					    unitNumberBtn  = new sap.ui.commons.Button({text:"Search History",press:function()
					    	{					    	
					    	            wipUnitHistoryTable.clearSelection();
						    			onChangeUnitNumber(unitNumberTF.getValue());					    	    
						    	    	
					    	}
						
						});
					    ServerResponse = new sap.ui.commons.TextView({
							design : sap.ui.commons.TextViewDesign.H5
					    });
					    
					    /* var wipUnitHistoryTable = sap.ui.getCore().byId();
					    if(wipUnitHistoryTable === undefined)*/
					       wipUnitHistoryTable =new sap.ui.table.DataTable(
						            {
						            	width : 'auto',
										visibleRowCount : 17,
										selectionMode : sap.ui.table.SelectionMode.Single,
										navigationMode: sap.ui.table.NavigationMode.Scrollbar,
										editable : true,
						              });
						
						function clearallFields()
						{
							//wipUnitHistoryTable.removeAllColumns();
							wipUnitHistoryTable.destroyNoData();
							wipUnitHistoryTable.clearSelection();
						}
						onChangeUnitNumber(null);
						function onChangeUnitNumber(unitNumber)
					    {
							if(unitNumber !=""){
								ServerResponse.setText("");
							 var viewData = {};
							 viewData.EntityName  = "RuntimeUnitStatus";
							 viewData.Condition = [ {ColumnName : "Status",
									Value : [ "UNIT_QUEUED",
											"UNIT_STARTED"],
									ConType : "or"
								} ];
							 viewData.TimeZone    = [{ColumnName :"PlannedCompletionDate"}];
							 viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
							 if(unitNumber!=null && unitNumber!='')
							 viewData.Match       = {UnitKey : {UnitNumber : unitNumber}};
							 viewData.OrderBy 	  = [{ColumnName :"UnitKey.UnitKey",Desc:false}];
							 viewData.Projection  = UNIT_STATUS_PROJECTION;
							  		 $.ajax({
									type : "POST",
									url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
									contentType : "application/json",
									data : JSON.stringify(viewData),dataType : "json",
									beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalue) 
									{    
										//console.log("unitDatavalue",unitDatavalue);										
										if (unitDatavalue != null&& unitDatavalue.length > 0) {									
										
											wipPrint=unitDatavalue;
										 var unitHistoryModel = new sap.ui.model.json.JSONModel();									
										unitHistoryModel.setData({rowvalue : unitDatavalue,unitHistoryCols: unitHistoryCols});
										wipUnitHistoryTable.setModel(unitHistoryModel);
										wipUnitHistoryTable.bindAggregation(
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
										wipUnitHistoryTable.bindRows("/rowvalue");
										}else
											{
											     ServerResponse.setText("Invalid Unit Number");
											     clearallFields();
											}
										
								},error : function(response) {
									console.log("Request Failed==>",response);
									if (response.responseText.indexOf('<html>') == -1)
										ServerResponse.setText(JSON.stringify(response.responseText));
									else
										ServerResponse.setText("Invalid Service Name");
								
					           }
							
							}); 
					    }else{
					    	ServerResponse.setText("Please Enter Unit Number.");
					    }  		 
					    }
						
						
						var wipButton = new sap.ui.commons.Button({
							text : "Print",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : function(){
								
								
								 var wipData=wipPrint;
							 
								var	wipNumber=wipData[0].UnitKey.UnitNumber;  
								 var sOption="toolbar=yes,location=yes,directories=yes,menubar=yes,";
							      sOption+="scrollbars=yes,width=1000,height=800,left=25,top=25";
							    
							  
							     winprint=window.open("","NGIMES",sOption);
							     
							      winprint.document.write("<html>");
							      winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}</style>");
							   	winprint.document.write("</head>");
							      
							      winprint.document.write("<body>");
							    
							      winprint.document.write('<input type="button" value="PRINT PAGE" onclick="window.focus();window.print();window.close();" />');
							  
							      winprint.document.write('<center><h2 style="font-family:Arial;">Work In Progress Report</h2></center>');
							     
							      winprint.document.write("<table ><tr><td>  Unit Number   </td><td>:"+wipNumber+"</td></tr></table>");
							  
							    //*********Start  Work Order History Print**************//*  
							   
							    var table1=
							   		"<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
							   		"<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>UnitNumber</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>OrderNumber</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>OrderItemNumber</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Unit Status</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>PlannedCompletionDate</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Operation Name</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyCreated</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>QtyStarted</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Employee Id</th>" +
							   	
							     		"</tr>";
							    for(var windex=0;windex<wipData.length;windex++){
							   	 table1+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(windex+1)+"</td>" +
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(wipData[windex].UnitKey.UnitNumber)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(wipData[windex].UnitKey.OrderItemObj.OrderKey.OrderNumber)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(wipData[windex].UnitKey.OrderItemObj.OrderItemNumber)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(wipData[windex].Status)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(wipData[windex].UnitKey.OrderItemObj.OrderKey.PlannedCompletionDate)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(wipData[windex].CurrentOperationName)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(wipData[windex].QtyCreated)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(wipData[windex].QtyStarted)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(wipData[windex].Transactions.EmployeeId)+'</td>'+
							     		'</tr>';
							   	 
							      }
							    winprint.document.write('</table><br><br>');
							    
							    winprint.document.write(table1);
							    
							    winprint.document.write('</body></html>');
							   
							 
							    winprint.window.stop();
							   
							 
								
							}
						});
						
							  		 

						/*var testButton = new sap.ui.commons.Button({
							text : "Test",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : function(){
								   var viewData={};
								   viewData.EntityName = "Unit";
							       $.ajax({
									type : "POST",
									url : "/AtachiNGIMES/xsds/shopfloor/CreateMultipleRecordInsert.xsjs",
									contentType : "application/json",
									data : JSON.stringify(viewData),dataType : "json",
									beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(unitDatavalue) 
									{  
									    console.log("Result-->"+unitDatavalue);
									},error : function(response) {
										console.log("Request Failed==>",response);
										if (response.responseText.indexOf('<html>') == -1)
											ServerResponse.setText(JSON.stringify(response.responseText));
										else
											ServerResponse.setText("Invalid Service Name");
									
						           }
							       });
							}
						});*/
							  		 
						
							  		layoutUnit.createRow(unitNumberLabel,unitNumberTF,unitNumberBtn,"",wipButton);
							  		
							  		var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
									serverResponseMLC.setColSpan(6);
									serverResponseMLC.addContent(ServerResponse);
									layoutUnit.createRow(serverResponseMLC);
									
									var unitNumberCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
									unitNumberCellMLC.setColSpan(10);
									unitNumberCellMLC.addContent(wipUnitHistoryTable);							
									layoutUnit.createRow(unitNumberCellMLC);						
									
									return layoutUnit;
					
					}

				});
