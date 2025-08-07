sap.ui
		.jsview(
				"problem.base.shopfloor.WorkOrder_History",
				{
					getControllerName : function() {
						return "problem.base.shopfloor.WorkOrder_History";
					},
					createContent : function(oController) {
						
						var ServerResponse = new sap.ui.commons.TextView({

							design : sap.ui.commons.TextViewDesign.H3
						});
						var workOrderPrint=[];
						
						// Create App User button
						var showWorkflow = new sap.ui.commons.Button({
							text : "Show Workflow",
							style : sap.ui.commons.ButtonStyle.Accept,
							enabled:false,
							press : function(){
								initializeDialogBox1();
								
							}
						});
					
						var woahHistoryCols = {
								"cols" : [ {
									"ColumnName" : "OrderNumber",
									"BindingAttribute" : "OrderNumber",
									"width" : "70px"
								}, {
									"ColumnName" : "PartName",
									"BindingAttribute" : "PartName",
									"width" : "70px"

								}, {
									"ColumnName" : "PartRevision",
									"BindingAttribute" : "PartRevision",
									"width" : "70px"
								}, {
									"ColumnName" : "Originator",
									"BindingAttribute" : "Originator",
									"width" : "60px"
								}, {
									"ColumnName" : "Approver",
									"BindingAttribute" : "Approver",
									"width" : "60px"
								}, 
								{
									"ColumnName" : "CreationTime",
									"BindingAttribute" : "CreationTime",
									"width" : "120px"
								}, {
									"ColumnName" : "ModifiedTime",
									"BindingAttribute" : "ModifiedTime",
									"width" : "120px"
								},{
									"ColumnName" : "Status",
									"BindingAttribute" : "Status",
									"width" : "80px"
								},{
									"ColumnName" : "CurrentOperationName",
									"BindingAttribute" : "CurrentOperationName",
									"width" : "90px"
								} ]
							};

						
						
						var woahHistoryModel = new sap.ui.model.json.JSONModel();
						var woahHistoryTable = new sap.ui.table.DataTable({
							
							visibleRowCount : 17,
							selectionMode : sap.ui.table.SelectionMode.Single,
							editable : true
						});
						
						
						
						
						
						
						
						var searchLabel = new sap.ui.commons.Label({
							text : "Search Work Order:",
							
						});

						// this function is use to search result.

						var oSearch = new sap.ui.commons.SearchField({
							enableListSuggest : false,
							enableClear : true,
							startSuggestion : 0,
							search : function(oEvent) {

								var filterValue = oEvent.getParameter("query");
								if (filterValue != "") {

									refreshWOHistory(filterValue+"%");

								} 

							},

							suggest : function(oEvent) {

								var filterValue = oEvent.getParameter("value");
								if (filterValue != "") {
									refreshWOHistory(filterValue+"%");
								} 
							}
						});
						
						
						
						
						
						
						
						
						
						
					
						
						
						
						
						var workflowName="";
						
						woahHistoryTable
								.attachRowSelect(function(event) {
									
									var selectedRowIndex = event
											.getParameter("rowContext");

									workflowName = woahHistoryModel.getProperty(
											"WorkflowName", selectedRowIndex);
									console.log("workflowName=",workflowName);
									
									showWorkflow.setEnabled(true);
									

								});

						
						function refreshWOHistory(filterValue) {
							
							if(filterValue!=undefined && filterValue!=null)
							{
							var viewData = {};
							viewData.EntityName = "WorkOrderApprovalHistory";
							
							
								viewData.Condition = [{ColumnName :"OrderNumber",Value : filterValue,ConType:"like"}];
								
							
							viewData.OrderBy = [ {ColumnName : "CreationTime",Desc:true}];
							
							
							

							$
									.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
										contentType : "application/json",
										data : JSON.stringify(viewData),
										dataType : "json",
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
											if (data != null && data != "") {
												
												workOrderPrint=data;
										
												woahHistoryModel.setData({
													rows : data,
													woahItems : woahHistoryCols
												});
												woahHistoryTable
														.setModel(woahHistoryModel);
												woahHistoryTable
														.bindAggregation(
																"columns",
																"/woahItems/cols",
																function(sId,
																		oContext) {
																	var textTV = new sap.ui.commons.TextView();
																	var bindString = oContext
																			.getProperty("BindingAttribute");
																	var bindwidth = oContext
																			.getProperty("width");
																	return new sap.ui.table.Column(
																			sId,
																			{
																				label : "{ColumnName}",
																				template : textTV
																						.bindText(bindString),
																				width : bindwidth,
																				sortProperty : bindString,
																				filterProperty : bindString
																			});
																});
												woahHistoryTable.bindRows("/rows");
												ServerResponse.setText("");
												
											}
											else{
												

												ServerResponse.setText("Invalid WorkOrder Number.");
											
											}
										}
									});
							}
							

						}

						

						
						// this function is use to initialize DialogBox.
						function initializeDialogBox1()
						{
							var editorDialog1 = new sap.ui.commons.Dialog();
							editorDialog1.setKeepInWindow(true);
							editorDialog1.setModal(false);
							editorDialog1.setResizable(true);
							
							editorDialog1.setTitle("Workflow [ "+workflowName+" ]");
							editorDialog1.setWidth("98%");
							editorDialog1.setHeight("98%");
							
							editorDialog1.setAutoClose(false);
							var buttonClose = new sap.ui.commons.Button({text: "Close", style : sap.ui.commons.ButtonStyle.Accept,press:closeDialog});
							editorDialog1.addButton(buttonClose);
							
							editorDialog1.setDefaultButton(buttonClose);
							editorDialog1.removeAllContent();
							 var editorHTML1 = new sap.ui.core.HTML({
									content: '<div>'+
									'<object width="100%" height="510px" type="text/html" data="com/atachi/base/jsPlumb/dom1.html?workflowName='+ workflowName +'" name="editorHTML">'+'<p>Editor was not loaded properly, Please contact Administator.</p>'
									+'</object>'+'</div>'
								});
							 
							 
						
								editorDialog1.addContent(editorHTML1);
								editorDialog1.open();
							
						}
						function closeDialog(oControlEvent) {
							oControlEvent.getSource().getParent().close();
						}

						
						
						var workPrintButton = new sap.ui.commons.Button({
							text : "Print",
							style : sap.ui.commons.ButtonStyle.Accept,
							press : function(){
								
								

								
								
								 var orderData=workOrderPrint;
							 
								var	workorderdNumber=orderData[0].OrderNumber;  
								 var sOption="toolbar=yes,location=yes,directories=yes,menubar=yes,";
							      sOption+="scrollbars=yes,width=1000,height=800,left=25,top=25";
							    
							  
							     winprint=window.open("","NGIMES",sOption);
							     
							      winprint.document.write("<html>");
							      winprint.document.write("<head><style> tr,td,h3,p{font-family:Arial;font-size:11px;}</style>");
							   	winprint.document.write("</head>");
							      
							      winprint.document.write("<body>");
							    
							      winprint.document.write('<input type="button" value="PRINT PAGE" onclick="window.focus();window.print();window.close();" />');
							  
							      winprint.document.write('<center><h2 style="font-family:Arial;">Work Order History Report</h2></center>');
							     
							      winprint.document.write("<table ><tr><td>Search Work Order       </td><td>:"+workorderdNumber+"</td></tr></table>");
							  
							    //*********Start  Work In Progress Print**************//*  
							   
							    var table1=
							   		"<table style='border-collapse:collapse; border:2px solid black;'width='100%' >" +
							   		"<tr><th style='border : 2px solid black;padding: 5px;text-align: left;'>S.No</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>OrderNumber</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>PartName</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>PartRevision</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Originator</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Approver</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>CreationTime</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>ModifiedTime</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>Status</th>" +
							   		"<th style='border : 2px solid black;padding: 5px;text-align: left;'>CurrentOperationName</th>" +
							   	
							     		"</tr>";
							    for(var windex=0;windex<orderData.length;windex++){
							   	 table1+="<tr><td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(windex+1)+"</td>" +
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(orderData[windex].OrderNumber)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(orderData[windex].PartName)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(orderData[windex].PartRevision)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(orderData[windex].Originator)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(orderData[windex].Approver)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(orderData[windex].CreationTime)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(orderData[windex].ModifiedTime)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(orderData[windex].Status)+'</td>'+
							     		"<td style='border : 2px solid black;padding: 5px;text-align: left;'>"+(orderData[windex].CurrentOperationName)+'</td>'+
							     		'</tr>';
							   	 
							      }
							    winprint.document.write('</table><br><br>');
							    
							    winprint.document.write(table1);
							    
							    winprint.document.write('</body></html>');
							   
							 
							    winprint.window.stop();
							   
							 
								
							}
						});
						
						
						
						
						
						var layout = new sap.ui.commons.layout.MatrixLayout(
								{

									layoutFixed : true,
									width : '1070px',
									columns : 4,
									widths : [ '180px','180px', '400px','350px']
								});
					
						layout.createRow(searchLabel,oSearch,showWorkflow,workPrintButton);
						layout.createRow(ServerResponse);
						var unitStatusCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
						unitStatusCellMLC.setColSpan(4);
						unitStatusCellMLC.addContent(woahHistoryTable);
						layout.createRow(unitStatusCellMLC);
						

						return layout;
					}
				});


