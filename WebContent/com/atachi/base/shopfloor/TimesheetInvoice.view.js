sap.ui.jsview("com.atachi.base.shopfloor.TimesheetInvoice",
				{getControllerName : function() {
						return "com.atachi.base.shopfloor.TimesheetInvoice";
					},
					createContent : function(oController) {
						
						
						
						ProjectLabel = new sap.ui.commons.Label({
							text : "User:",
							required : true,
							labelFor : "ProjectCombo1"
						});
						
						ProjectCombo1 = new sap.ui.commons.DropdownBox({
							
							tooltip : "Select Project",
							editable : true	
						});
						 TimeSheetsearchbutton = new sap.ui.commons.Button({
								text : "Get Invoice",
								style : sap.ui.commons.ButtonStyle.Accept,
								press : getInvoice
								
								});
						 loadProjects();
						 function getInvoice(){
							 
							 var employeename=ProjectCombo1.getValue();
							 var hours=10;
							 var number1=9550195920;
							 var number2=9154198666;
							 var email1="email@email.com";
							 var email2="email@email.com";
							 var customername="sravan";
							 var address1="hyt";
							 var address2="hyt";
							 var projectname="glass";
							 var description="desc";
							 var duration="1234";
							 window.open("https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/invoice?hours="+hours+"&Number="+number1+"&Numbers="+number2+"&Email="+email1+"&Email1="+email2+"&Customer="+customername+"&address1="+address1+"&address2="+address2+"&Projectname="+projectname+"&EmployeeName="+employeename+"&Desc="+description+"&Period="+duration+"");
							/* $.ajax({
						            url : "https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/invoice",
						            method : 'GET',
						            dataType:'jsonp',
						            success : function(myTxt) {
						          	//alert(myTxt);
						          	 //console.log(myTxt);
						          	 
						            },
						          	      
						            error : function(jqXHR, textStatus, errorThrown) {
						                  if (jqXHR.responseText == undefined) {
						                  	console.log('undefined value from server');
						                  } else {
						                  	console.log(jqXHR.responseText);
						                  }
						            }
						      })*/
						 }
						 
						 function loadProjects(){
								
								var Projectget = {}; 
								Projectget.EntityName = "ApplicationUser";
								//Projectget.Condition = [{ColumnName : "ConfigurationAttribute.EntityType",Value : "ApplicationUser"},{ColumnName : "ConfigurationAttribute.AttributeName",Value :"Project" },{ColumnName : "EntityName",Value : sessionUserId}];
								Projectget.Projection = {
										UserId : true
								};
								Projectget.schemaName = schemaPackName;
								Projectget.cdsName = cdsName;
								$.ajax({
											type : "POST",
											url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
											contentType : "application/json",
											data : JSON
													.stringify(Projectget),
											dataType : "json",
											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
											if(data != null && data!="")	{
												console.log("data::::::"+data[0].UserId);
		                                          //var data1= data[0].AttributeValues.split(';');
													if(data != null && data.length!==1){
		                                    	  for (var i = 0; i < data.length; i++) {
		                                    		  
														if(data[i].UserId!=""){
		                                    		  ProjectCombo1.addItem(new sap.ui.core.ListItem({
																			                              text : data[i].UserId
																		                                }));
															                             }
		                                    	  }} 
											}	
//												console.log("data::::::"+data[0].AttributeValues);
//	                                          var data1= data[0].AttributeValues.split(';');
//												if(data1 != null && data1.length!==1){
//	                                    	  for (var i = 0; i < data1.length; i++) {
//													
//												 projectNameCombo.addItem(new sap.ui.core.ListItem({
//																		                              text : data1[i]
//																	                                }));
//														                             }
//		                                               } 
												else {
												   
													mbox("INFO", "Project Data Set Not Available", "There is not assined project for login user" )
													
												}
											
											}
											
											
											
											});
											}
						 
						 
						 
						 
						 
						 
						 
						 
						 
						 
						 
						 
						 
						 
						 
						 
						 
						  bomItemModificationLayout = new sap.ui.commons.layout.MatrixLayout(
									{
										layoutFixed : true,
										width : '1070px',
										columns : 5,
										widths : [ '160px', '160px', '200px',
												 '200px','200px' ]
									});
							 var sopMLC = new sap.ui.commons.layout.MatrixLayoutCell();  
							 
							 bomItemModificationLayout.createRow(ProjectLabel, ProjectCombo1,TimeSheetsearchbutton);
			
							 bomItemModificationLayout.createRow("");
							 bomItemModificationLayout.createRow("");
						//	bomItemModificationLayout.createRow(ServerResponse);
						
							//sopMLC.addContent(sopTable);
							
							sopMLC.setColSpan(10);
							bomItemModificationLayout.createRow(sopMLC);
							
							
							/*serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
							serverResponseMLC.setColSpan(4);
							serverResponseMLC.addContent(ServerResponse);*/
							
						

						return bomItemModificationLayout;
					
					
					
					
					
					
					
						 
						 
						
						
						
						
					}});