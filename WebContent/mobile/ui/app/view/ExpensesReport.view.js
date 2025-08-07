sap.ui
		.jsview(
				"app.view.ExpensesReport",
				{
					getControllerName : function() {
						return "app.view.ExpensesReport";
					},
					createContent : function(oController) {
						
						
						   var ExpensesReportPage = new sap.m.Page({
							     
							  	  title:"Expenses Report",
							      showNavButton: true,
							      footer: oFooter,
							      navButtonTap: function()
							      {
							    	  if(saveLaunchPad!="" ){
											app.to("launchPad");
										}
										else{
										app.to("screenSelection");
										}
							      },
							      content: [ getControls()]
							        }).addStyleClass("BackgroundStyle");
							   // createPartMaster 

							  return ExpensesReportPage;	
							  function getControls() {	
						
						
						          var backButtonLayout=null;
								  var Detailscontainer=null;
								  var selectedExpensesDataIdlbl=new sap.m.Label().addStyleClass("label2");
								  var selectedProjectName=null;
									var selectedProjectStage=null;
									var selectedEmployeeName=null;
									var selectedTotalExpenses=null;
									var selectedTravelExPenses=null;
									var selectedFoodExpenses=null;
									var selectedNameOfTheHotel=null;
									var selectedNumberOfDays=null;
									var selectedMiscellanousExpenses=null;
									var selectedVehicleExpenses=null;
									var selectedVehicleType=null;
									var selectedNumberOfKms=null;
									var selectedStatus=null;
									var TotalExpenses=null;
									    var selectedProjectNamelbl=new sap.m.Label().addStyleClass("label2");
										var selectedProjectStagelbl=new sap.m.Label().addStyleClass("label2");
										var selectedEmployeeNamelbl=new sap.m.Label().addStyleClass("label2");
										var selectedTotalExpenseslbl= new sap.m.Label().addStyleClass("label2");
										var selectedTravelExPenseslbl= new sap.m.Label().addStyleClass("label2");
										var selectedFoodExpenseslbl= new sap.m.Label().addStyleClass("label2");
										var selectedNameOfTheHotellbl=new sap.m.Label().addStyleClass("label2");
										var selectedNumberOfDayslbl=new sap.m.Label().addStyleClass("label2");
										var selectedMiscellanousExpenseslbl=new sap.m.Label().addStyleClass("label2");
										var selectedVehicleExpenseslbl=new sap.m.Label().addStyleClass("label2");
										var selectedVehicleTypelbl=new sap.m.Label().addStyleClass("label2");
										var selectedNumberOfKmslbl=new sap.m.Label().addStyleClass("label2");
										var selectedStatuslbl=new sap.m.Label().addStyleClass("label2");
										var selectedVehicleTravelDatelbl=new sap.m.Label().addStyleClass("label2");
										var selectedAccommodationExpenseslbl=new sap.m.Label().addStyleClass("label2");
										
				        var travelexpenseslabel=null;
						var ExpensesModel=null;		  
						var oItem1=null;
						var oItem2=null;
						var oItem3=null;
						var oItem4=null;
						var ExpensesTable=null;		  
						var ExpensesDataTemplate=null;
						var selectedExpensesDataId=null;
						var selectedVehicleTravelDate="";
						var foodexpenseslabel="";
						var accommodationexpenseslabel="";
						var vehicleexpenseslabel="";
						var Mscexpenseslabel="";
						var totalexpenseslabel="";
						var selectedTravelExpenses="";
						var selectedFoodExpenses="";
						var selectedAccommodationExpenses="";
						var selectedvehicleExpenses="";
						var selectedMiscelleanousExpenses="";
						var submitButton=null;
						var OkButton=null;
						var ProjectNameLabel = null;
						var ProjectNameCombo = null;
						var ProjectStageLabel = null;
						var ProjectStageCombo = null;
						var pullToRefresh=null;
						var oDialog=null;
						var vbox1=null;
						var vbox2=null;
						var backButtonLayout=null;
						
						var commentsTxt=sap.m.TextArea();

						
						BackButton = new sap.m.Label();
						
						
						OkButton = new sap.m.Button({

	                          text: "Close",

	                          tap: closefun

	                   }).addStyleClass("buttonStyle1");;
						
						ApproveButton = new sap.m.Button({

	                          text: "Approve",

	                          tap: ApproveExpenses

	                   });
						
						commentsButton = new sap.m.Button({
	                          text: "Deny",
	                          tap: function(){
	                        	  oDialog1.open();  
	                          }

	                   }).addStyleClass("buttonStyle1");
						
						closeButton = new sap.m.Button({
	                          text: "close",
	                          tap: function(){
	                        	 
	                        	  
	                        	  oDialog1.close();  
	                          
	                          }

	                   }).addStyleClass("buttonStyle");

						
						DenyButton = new sap.m.Button({
	                          text: "Deny",
	                          tap : DenyExpenses

	                   }).addStyleClass("buttonStyle");

						DetailsButton = new sap.m.Button({
	                          text: "More Details",
	                          tap : showdetails

	                   }).addStyleClass("buttonStyle");
						
						oDialog = new sap.m.Dialog({

	                    	  

	                          title:"Details of Expenses",

	                          modal: true,

	                          contentWidth:"1em",

	                          buttons: [commentsButton,ApproveButton,OkButton],

	                   content:[
	                            
	                            vcontainer = new sap.ui.layout.VerticalLayout({
	                        		content:[
	                        		         
	                        		         
	                                         totalexpenseslabel= new sap.m.Label({text:"Travel Expenses:"+selectedTotalExpenses}).addStyleClass("label2"),

	             	                          travelexpenseslabel= new sap.m.Label({text:"Travel Expenses:"+selectedTravelExpenses}).addStyleClass("label2"),
	             	                          foodexpenseslabel=new sap.m.Label({text:"Food Expenses:"+selectedFoodExpenses}).addStyleClass("label2"),
	             	                          
	             	                          accommodationexpenseslabel=new sap.m.Label({text:"Accommodation Expenses:"+selectedAccommodationExpenses}).addStyleClass("label2"),
	             	                          vehicleexpenseslabel=new sap.m.Label({text:"Vehicle Expenses:"+selectedvehicleExpenses}).addStyleClass("label2"),
	             	                          Mscexpenseslabel=new sap.m.Label({text:"Miscelleanous Expenses:"+selectedMiscelleanousExpenses}).addStyleClass("label2"),
	             	                         
	             	                         DetailsButton
	             	                         
	                        		         
	                        		         ]}),

	                            ]});
						
						
						oDialog1 = new sap.m.Dialog({


	                          title:"Please Enter Comments",
	                          modal: true,
	                          contentWidth:"1em",
	                          buttons: [DenyButton,closeButton],

	                          content:[
	                            
                              
	                            vcontainer = new sap.ui.layout.VerticalLayout({
	                        		content:[
	                        		         
                                     commentslabel= new sap.m.Label({text:"Comments:"}).addStyleClass("label2"),       
                                     commentsTxt,    
	                                       	                        		         
	                        		         ]}),
	                     

	   

	                            ]});
					
						
						var vbox = new sap.m.VBox({
							items : [
							      
									    
									    
									    
							vbox1=new sap.m.VBox({		    
                              items:[
                                     
                                vbox2=new sap.m.VBox({		    
                                     items:[
                                     
									    ProjectNameLabel = new sap.m.Text({text:" Select Project:"}).addStyleClass("label1"),
									    ProjectNameCombo	= new sap.m.Select("Projectname",{placeholder: "Select Project Name",width:'250px',}),

	
	
									    ProjectStageLabel = new sap.m.Text({text:"Select Stage:"}).addStyleClass("label1"),
									    ProjectStageCombo	= new sap.m.Select("Projectstage",{placeholder: "Select Project Stage",width:'250px',}),
	

									    
				submitButton = new sap.m.Button({text: 'Search', 
                        type: sap.m.ButtonType.Accept
                        ,press: loadExpenses
                      }).addStyleClass("buttonStyle"), 
                      
  
							         panel =   new sap.m.Panel({
				                           
						                   content: [
						                             
						                      ExpensesTable = new sap.m.Table({
							      				    growing : true,
							      				    growingThreshold: 3,
							      				    width : "1500px",
							      				    inset : false,
							      				    mode: "SingleSelectLeft",
							      				    showUnread : true,
							      				    growingScrollToLoad : false,
							      				    selectionChange:function(oEvent) {
							      				    	
							      				    
							      				    }
							      				    }) 
						                      ],
					                             width: screen.width+"px",
					                            
					                             }),
					                             scroll = new sap.m.ScrollContainer({
				      				 				  
					                            	 width : screen.width+"px",
					                                 horizontal : true,
					                                 vertical : true,
					                                 		                            	 
				      				 					  
				      				 					}),
				      				 					scroll.addContent(ExpensesTable),
				      				 					TotalExpensesLabel = new sap.m.Text({text:"Total Expenses:"}).addStyleClass("label2"),
										      			
				      				 					
										      			TotalExpenses=new sap.m.Input({
															width : '200px',
															enabled : false,
															change:function(){
											      								
												            		}
															
														}),
				      				 					],
							                            justifyContent : sap.m.FlexJustifyContent.Start,
				      									alignItems : sap.m.FlexAlignItems.Center
				      									}),
				      				 					],
							                            justifyContent : sap.m.FlexJustifyContent.Start,
				      									alignItems : sap.m.FlexAlignItems.Center
				      									}),
				      				 				 
				      									TravelPanel =   new sap.m.Panel({
											        	 
								                           
										                   content: [

										                       new sap.ui.layout.VerticalLayout({
										           	                  content:[
										           	         
				                                                    TravelHeadingLabel = new sap.m.Text({text:"Travel Expenses:"}).addStyleClass("label5"),

										                       ]}),
				                                          



										                             
				                                         TravelTable = new sap.m.Table({
											      				    growing : true,
											      				    growingThreshold: 3,
											      				    width : "1500px",
											      				    inset : false,
											      				    mode: "SingleSelectLeft",
											      				    showUnread : true,
											      				    growingScrollToLoad : false,
											      				    selectionChange:function(oEvent) {
											      				    	
											      				    
											      				    }
											      				    }) 
										                      ],
									                             width: screen.width+"px",
									                            
									                             }),
									                             scroll1 = new sap.m.ScrollContainer({
								      				 				  
									                            	 width : screen.width+"px",
									                                 horizontal : true,
									                                 vertical : true,
									                                 		                            	 
								      				 					  
								      				 					}),
								      				 					scroll1.addContent(TravelTable),
												
								      			TotalTravelExpensesLabel = new sap.m.Text({text:"Total Travel Expenses:"}).addStyleClass("label2"),
								      			
								      				 					
								      			TotalTravelExpenses=new sap.m.Input({
													width : '200px',
													enabled : false,
													change:function(){
									      								
										            		}
													
												}),
												 FoodPanel =   new sap.m.Panel({
										        	 
							                           
									                   content: [
									                             
									                             new sap.ui.layout.VerticalLayout({
										           	                  content:[
										           	         
										           	        				FoodHeadingLabel = new sap.m.Text({text:"Food Expenses:"}).addStyleClass("label5"),


										           	     				 											           	         
										           	     				  ]}),



									                             
			                                         FoodTable = new sap.m.Table({
										      				    growing : true,
										      				    growingThreshold: 3,
										      				    width : "1500px",
										      				    inset : false,
										      				    mode: "SingleSelectLeft",
										      				    showUnread : true,
										      				    growingScrollToLoad : false,
										      				    selectionChange:function(oEvent) {
										      				    	
										      				    
										      				    }
										      				    }) 
									                      ],
								                             width: screen.width+"px",
								                            
								                             }),
								                             FoodTableScroll = new sap.m.ScrollContainer({
							      				 				  
								                            	 width : screen.width+"px",
								                                 horizontal : true,
								                                 vertical : true,
								                                 		                            	 
							      				 					  
							      				 					}),
							      				 					FoodTableScroll.addContent(FoodTable),		 					
							      	
							      				 					
							      				 					
							      				 					
//////////////////////////////////////////////////////							      				 					
							      				 	
							      				 					
							      				 					
							      				 					TotalFoodExpensesLabel = new sap.m.Text({text:"Total Food Expenses:"}).addStyleClass("label2"),
							      					      			
							      				 					
							      					      			TotalFoodExpenses=new sap.m.Input({
							      										width : '200px',
							      										enabled : false,
							      										change:function(){
							      											
							      											
							      						            										      										}
							      										
							      									}),
							      							backButtonLayout=new sap.ui.layout.VerticalLayout({
											           	                  content:[

							      									BackButton
							      									]}),
				      				 				  ],
							justifyContent : sap.m.FlexJustifyContent.Start,
							alignItems : sap.m.FlexAlignItems.Center
						});
						 oItem1 = new sap.ui.core.ListItem();
					     oItem1.setText("Pre Sales");
			             ProjectStageCombo.addItem(oItem1);
			             oItem2 = new sap.ui.core.ListItem();
			             oItem2.setText("Sales");
			             ProjectStageCombo.addItem(oItem2);
			             oItem3 = new sap.ui.core.ListItem();
			             oItem3.setText("Implimentation");
			             ProjectStageCombo.addItem(oItem3);
			             oItem4 = new sap.ui.core.ListItem();
			             oItem4.setText("Support");
			             ProjectStageCombo.addItem(oItem4);
			             oItem5 = new sap.ui.core.ListItem();
			             oItem5.setText("All");
			             ProjectStageCombo.addItem(oItem5);      

			             ExpensesTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "ExpensesDataId"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      })); 	

			             
			             
			             ExpensesTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Project Name"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						      
						ExpensesTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Project Stage"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						      
						ExpensesTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Employee Name"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      }));
						      
						ExpensesTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Status"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      })); 	
						
						ExpensesTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Total Expenses"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      })); 
						 
						ExpensesTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Travel Expenses"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      }));
						      
						ExpensesTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Food Expenses"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "40%",
							      })); 	
						     
						ExpensesTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Accommodation Expenses"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "70%",
						      }));
					
						      
						ExpensesTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Miscellanous Expenses"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "60%",
							      })); 	
						ExpensesTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Vehicle Expenses"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "70%",
						      }));
						
						ExpensesTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Vehicle Travel Date"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "70%",
						      }));
						      
					ExpensesTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Vehicle Type"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "50%",
							      })); 	
						      
					

						ExpensesDataTemplate = new sap.m.ColumnListItem({
					    		type : "Navigation",
					    		unread : false,
					    		vAlign : "Middle",
					    		cells : [
                                          new sap.m.Text({
	                                       text : "{ExpensesDataId}",
	                                        wrapping : false
                                           }),
					    		         new sap.m.Text({
					    		        	 text : "{ProjectName}",
					    		        	 wrapping : false
					    		         }),
					    		         new sap.m.Text({
					    		        	 text: "{ProjectStage}",
					    		        	 wrapping : false
					    		         }),
					    		         new sap.m.Text({
					    		        	 text: "{EmployeeName}",
					    		        	 wrapping : false
					    		         }),
					    		         new sap.m.Text({
		                                       text : "{Status}",
		                                        wrapping : false
	                                           }),
	                                           
					    		         new sap.m.Text({
					    		        	 text: "{TotalExpenses}",
					    		        	 wrapping : false
					    		         }), 
					    		         
					    		         new sap.m.Text({
					    		        	 text: "{TravelExPenses}",
					    		        	 wrapping : false
					    		         }),
					    		         
					    		         new sap.m.Text({
					    		        	 text: "{FoodExpenses}",
					    		        	 wrapping : false
					    		         }),
					    		         new sap.m.Text({
					    		        	 text : "{AccomidationExpenses}",
					    		        	 wrapping : false
					    		         }),
					    		         
					    		         new sap.m.Text({
					    		        	 text: "{MiscellanousExpenses}",
					    		        	 wrapping : false
					    		         }),
					    		         
					    		         new sap.m.Text({
					    		        	 text: "{VehicleExpenses}",
					    		        	 wrapping : false
					    		         }),
					    		         
					    		         new sap.m.Text({
					    		        	 text: "{VehicleTravelDate}",
					    		        	 wrapping : false
					    		         }),
					    		         
					    		         new sap.m.Text({
					    		        	 text: "{VehicleType}",
					    		        	 wrapping : false
					    		         })
					    		         ]
					    	});
						 
						
						FoodTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Date"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						      
			             FoodTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Food"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						      
			             FoodTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Resturant Name"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      }));
						      
			             FoodTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Bill Amount"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      })); 
							     
												      
					

						FoodDataTemplate = new sap.m.ColumnListItem({
					    		type : "Navigation",
					    		unread : false,
					    		vAlign : "Middle",
					    		cells : [
					    		         new sap.m.Text({
					    		        	 text : "{Date}",
					    		        	 wrapping : false
					    		         }),
					    		         new sap.m.Text({
					    		        	 text: "{FoodType}",
					    		        	 wrapping : false
					    		         }),
					    		         new sap.m.Text({
					    		        	 text: "{NameOfTheResturant}",
					    		        	 wrapping : false
					    		         }), 
					    		         new sap.m.Text({
					    		        	 text: "{BillAmount}",
					    		        	 wrapping : false
					    		         }) 
					    		        
					    		         ]
					    	
						});

						
						TravelTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Travel Start Date"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						      
						TravelTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Travel End Date"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						      
						TravelTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Traveled From"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      }));
						      
						TravelTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Travel To"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      })); 
						 
						TravelTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Traveled By"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      }));
						      
						TravelTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Travel Expenses"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "40%",
							      })); 	
						     
												      
					

						TravelDataTemplate = new sap.m.ColumnListItem({
					    		type : "Navigation",
					    		unread : false,
					    		vAlign : "Middle",
					    		cells : [
					    		         new sap.m.Text({
					    		        	 text : "{TravelStartDate}",
					    		        	 wrapping : false
					    		         }),
					    		         new sap.m.Text({
					    		        	 text: "{TravelEndDate}",
					    		        	 wrapping : false
					    		         }),
					    		         new sap.m.Text({
					    		        	 text: "{TraveledFrom}",
					    		        	 wrapping : false
					    		         }), 
					    		         new sap.m.Text({
					    		        	 text: "{TraveledTo}",
					    		        	 wrapping : false
					    		         }), 
					    		         new sap.m.Text({
					    		        	 text: "{TraveledBy}",
					    		        	 wrapping : false
					    		         }), 
					    		         new sap.m.Text({
					    		        	 text: "{TravelBillAmount}",
					    		        	 wrapping : false
					    		         })
					    		         ]
					    	
						});

						
						
						
						loadProjects();
						///////function is to load projects to combo box
						
                      function loadProjects(){
							
							var Projectget = {}; 
							Projectget.EntityName = "ConfigurationValues";
							Projectget.Condition = [{ColumnName : "ConfigurationAttribute.EntityType",Value : "ApplicationUser"},{ColumnName : "ConfigurationAttribute.AttributeName",Value :"Project" },{ColumnName : "EntityName",Value : sessionUserId}];
							Projectget.Projection = {
									AttributeValues : true
							};
							$.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
										contentType : "application/json",
										data : JSON
												.stringify(Projectget),
										dataType : "json",
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
										if(data != null && data!="")	{
											console.log("data::::::"+data[0].AttributeValues);
	                                          var data1= data[0].AttributeValues.split(';');
												if(data1 != null && data1.length!==1){
	                                    	  for (var i = 0; i < data1.length; i++) {
													
												 ProjectNameCombo.addItem(new sap.ui.core.ListItem({
																		                              text : data1[i]
																	                                }));
														                             }
	                                    	  
		                                               } 
												else {
													   
													sap.m.MessageToast.show("There is not assined project for login user" );
													
												}
										}	 
										
										}
										
										
										
										});
										}
                      
                      
                      
                      
                      //////load Travel Expenses of a record
                      
                      function loadTravelData(){
				        	

				        	//shiftDropBox1.removeAllItems();
				        	//unitDropBox.removeAllItems();
				        	
                  	  TravelTable.unbindAggregation();
                  	 
							var travelData = {};
							travelData.EntityName = "EmployeeTravelExpenses";	
							travelData.Condition=[{ColumnName : "ExpensesDataId",Value : selectedExpensesDataId+""}	
							];
							
							travelData.Projection = {
									EmployeeTravelExpensesId:true,
									TraveledFrom:true,
									TraveledTo : true,
									TravelStartDate:true,
									TravelEndDate : true,
									TraveledBy : true,
									EmployeeName:true,
									TravelBillAmount:true,
									ExpensesDataId :true
							};
							

							$.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
										contentType : "application/json",
										data : JSON.stringify(travelData),
										dataType : "json",
										async:false,
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(Data1) {
											//TimesheetPrint = Data;
										    TravelDataTemp=Data1;
										    var travelExpenses=0;
										    if(Data1.length!=0){
										    	for(var i=0;i<Data1.length;i++){
										    		
										    		travelExpenses=travelExpenses+parseFloat(Data1[i].TravelBillAmount);
										    	}
										    	
										    }
										    
										    TotalTravelExpenses.setValue(travelExpenses);
										    TotalTravelExpenses.fireChange();
											TravelModel=new sap.ui.model.json.JSONModel();
											
											console.log("travel details table..............",Data1);
											/*travelDetailsModel.setData({
												rows : Data1,
												traveldetailCols : traveldetailCols
											
											});*/
											console.log('Checking data ',Data1);
											TravelModel.setData({contextRows: Data1});
											TravelTable.setModel(TravelModel);
											TravelTable.bindAggregation("items", { path: "/contextRows", template : TravelDataTemplate});

										}
									});
				        }

                      
                      
						 function loadFoodData(){
					        	
					        	//shiftDropBox1.removeAllItems();
					        	//unitDropBox.removeAllItems();
					        	
						    	FoodTable.unbindAggregation();
						    	//foodDetailsTable.clearSelection();
								var foodData = {};
								foodData.EntityName = "EmployeeFoodExpenses";	
								foodData.Condition=[{ColumnName : "ExpensesDataId",Value : selectedExpensesDataId}	
								];
								
								foodData.Projection = {
										
										EmployeeFoodExpensesId:true,
										Date:true,
										FoodType:true,
										NameOfTheResturant : true,
										BillAmount:true,
									    EmployeeName:true,
									    ExpensesDataId :true,
								};
								
								
								$.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
											contentType : "application/json",
											data : JSON.stringify(foodData),
											dataType : "json",
											async:false,
											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(Data) {
												//TimesheetPrint = Data;
												FoodDataTemp=Data;
											    var foodExpenses=0;
											    if(Data.length!=0){
											    	for(var i=0;i<Data.length;i++){
											    		
											    		foodExpenses=foodExpenses+parseFloat(Data[i].BillAmount);
											    	}
											    	
											    }
											    
											    TotalFoodExpenses.setValue(foodExpenses);
											    TotalFoodExpenses.fireChange();
											    
											    FoodModel=new sap.ui.model.json.JSONModel();
												
												
												/*travelDetailsModel.setData({
													rows : Data1,
													traveldetailCols : traveldetailCols
												
												});*/
												console.log('Checking data ',Data);
												FoodModel.setData({contextRows: Data});
												FoodTable.setModel(FoodModel);
												FoodTable.bindAggregation("items", { path: "/contextRows", template : FoodDataTemplate});
											    
												console.log("food details table..............",Data);
											
												
											}
										});
					        }
                      
						
						 
						 function loadExpenses() {
							 
							 
							 ExpensesTable.unbindAggregation();
							if(ProjectNameCombo.getSelectedItem().getText()!=""&&ProjectStageCombo.getSelectedItem().getText()!=""&&ProjectStageCombo.getSelectedItem().getText()!=null&&ProjectNameCombo.getSelectedItem().getText()!=null){
							var expenses = {};
							expenses.EntityName = "ExpensesData";
							
							if(ProjectStageCombo.getSelectedItem().getText()=="All"){
								expenses.Condition=[{ColumnName : "ProjectName",Value : ProjectNameCombo.getSelectedItem().getText()},{ColumnName : "Status",Value : "Waiting For Approval"}];
							}else{
								
							//expenses.Condition=[{ColumnName : "Status",Value : "Waiting For Review"},{ColumnName : "ProjectName",Value : ProjectNameCombo.getSelectedItem().getText()},{ColumnName : "ProjectStage",Value : ProjectStageCombo.getSelectedItem().getText()}
							//];
								expenses.Condition=[{ColumnName : "Status",Value : "Waiting For Approval"},{ColumnName : "ProjectName",Value : ProjectNameCombo.getSelectedItem().getText()},{ColumnName : "ProjectStage",Value : ProjectStageCombo.getSelectedItem().getText()}
								];
							}
							
							expenses.Projection = {
									
									ExpensesDataId :true,
									ProjectName :true,
									ProjectStage :true,
									EmployeeName  : true,
									TotalExpenses :true,
									TravelExPenses  : true,
									FoodExpenses  : true,
									AccomidationExpenses :true,
									MiscellanousExpenses :true,
									VehicleExpenses  :true,
									VehicleTravelDate :true,
									NameOfTheHotel :true,
									NumberOfDays :true,
									VehicleType:true,
									NumberOfKms:true,
									Comments :true,
									Status:true

									};
							
							expenses.Limit = 500;
							
							
							$.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
										contentType : "application/json",
										data : JSON.stringify(expenses),
										dataType : "json",
										success : function(datavalue) {
											console.log("datavalue", JSON.stringify(datavalue));
											
											var Expenses=0;
										    if(datavalue.length!=0){
										    	for(var i=0;i<datavalue.length;i++){
										    		
										    		Expenses=Expenses+parseFloat(datavalue[i].TotalExpenses);
										    	}
										    	
										    }
										    
										    TotalExpenses.setValue(Expenses);
											
											ExpensesModel=new sap.ui.model.json.JSONModel();
											ExpensesModel.setData({contextRows: datavalue});
											ExpensesTable.setModel(ExpensesModel);
											ExpensesTable.bindAggregation("items", { path: "/contextRows", template : ExpensesDataTemplate});
											selectedExpensesDataId="0";
											loadFoodData();
											loadTravelData();
										

										}

									});}else{
										
									
										sap.m.MessageToast.show("Select Project and Project Stage");
									}
							

						}
						
						function closefun(){
							
							oDialog.close();
							loadExpenses();
						}
						
						
						function DenyExpenses(){
						    	
						    	if(commentsTxt.getValue()!=""&&commentsTxt.getValue()!=null){
						    	if(selectedExpensesDataId!=null&&selectedExpensesDataId!=""){
								
						    		var oJSONEntityData={};
								createJSONData={};
								
								
								oJSONEntityData.ProjectName = selectedProjectName;
								oJSONEntityData.ProjectStage = selectedProjectStage;
								oJSONEntityData.EmployeeName = selectedEmployeeName;
								oJSONEntityData.TotalExpenses = selectedTotalExpenses;
								oJSONEntityData.TravelExPenses = selectedTravelExpenses;
								oJSONEntityData.FoodExpenses = selectedFoodExpenses;
								oJSONEntityData.AccomidationExpenses = selectedAccommodationExpenses;
								oJSONEntityData.NameOfTheHotel = selectedNameOfTheHotel;
								oJSONEntityData.NumberOfDays = selectedNumberOfDays;
								oJSONEntityData.MiscellanousExpenses=selectedMiscellanousExpenses;
								oJSONEntityData.VehicleExpenses=selectedVehicleExpenses;
								oJSONEntityData.VehicleTravelDate=selectedVehicleTravelDate;
								oJSONEntityData.VehicleType=selectedVehicleType;
								oJSONEntityData.NumberOfKms=selectedNumberOfKms;
								oJSONEntityData.Comments=commentsTxt.getValue();
								oJSONEntityData.Status="Denied";
								createJSONData.JSONEntityData=oJSONEntityData;
								
								
								
									//selectedExpensesDataId=0;
								
								createJSONData.KeyData = {
										
										ExpensesDataId : selectedExpensesDataId
								
								};
								
								
								$.ajax({
									type : "POST",
									url : "/AtachiNGIMES/xsds/shopfloor/AddOrUpdateTotalExpenses.xsjs",
									contentType : "application/json",
									data : JSON
											.stringify(createJSONData),
									dataType : "json",
									beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
										console.log("Result==>",
												response);
										oDialog1.close();
										oDialog.close();
										
										loadExpenses();
										selectedExpensesDataId="0";
										loadFoodData();
										loadTravelData();
										/*addFoodExpenses(selectedExpensesDataId);
										addTravelExpenses(selectedExpensesDataId);
										
										loadFoodData();
										loadTravelData();*/
									    
										//ServerResponse.setText("Travel data inserted Successfully ID==>>"+response);
										commentsTxt.setValue("");
									},
									
									error : function(response) {
										console.log(
												"Request Failed==>",
												response);
										if (response.responseText
												.indexOf('<html>') == -1)
											console.log(response.responseText);
										else
											console.log("Invalid Service Name");
									},

								});
						
						    	
						    	}
						    	
						    	}else{
						    		
						    		sap.m.MessageToast.show("please enter comments");
						    	}
						    }
						
						////////////////function is to show all the details of a expense record 
						function showdetails(){
							oDialog.close();
							vbox1.removeAllItems();
							vbox1.addItem(Detailscontainer);
							backButtonLayout.removeAllContent();
						BackButton=new sap.m.Button({

		                          text: "Back",

		                          tap: backtoapprove

		                   }).addStyleClass("buttonStyle");
						
						backButtonLayout.addContent(BackButton);
						}
						
						
		                  ////////////////function is to bring back to approve ui
						
						function backtoapprove(){
							
							vbox1.removeAllItems();
							
							vbox1.addItem(vbox2);
							
							oDialog.open();
							
							backButtonLayout.removeAllContent();
							
							
							   
						     }
						
						/////////////function i s to approve the expenses record  
						
						function ApproveExpenses(){
						    	
						    	
						    	if(selectedExpensesDataId!=null&&selectedExpensesDataId!=""){
								
						    		var oJSONEntityData={};
								createJSONData={};
								
								
								oJSONEntityData.ProjectName = selectedProjectName;
								oJSONEntityData.ProjectStage = selectedProjectStage;
								oJSONEntityData.EmployeeName = selectedEmployeeName;
								oJSONEntityData.TotalExpenses = selectedTotalExpenses;
								oJSONEntityData.TravelExPenses = selectedTravelExpenses;
								oJSONEntityData.FoodExpenses = selectedFoodExpenses;
								oJSONEntityData.AccomidationExpenses = selectedAccommodationExpenses;
								oJSONEntityData.NameOfTheHotel = selectedNameOfTheHotel;
								oJSONEntityData.NumberOfDays = selectedNumberOfDays;
								oJSONEntityData.MiscellanousExpenses=selectedMiscellanousExpenses;
								oJSONEntityData.VehicleExpenses=selectedVehicleExpenses;
								oJSONEntityData.VehicleTravelDate=selectedVehicleTravelDate;
								oJSONEntityData.VehicleType=selectedVehicleType;
								oJSONEntityData.NumberOfKms=selectedNumberOfKms;
								oJSONEntityData.Comments="";
								oJSONEntityData.Status="APPROVED";
								
					
								createJSONData.JSONEntityData=oJSONEntityData;
								
								
								
									//selectedExpensesDataId=0;
								
								createJSONData.KeyData = {
										
										ExpensesDataId : selectedExpensesDataId
								
								};
								
								
								$.ajax({
									type : "POST",
									url : "/AtachiNGIMES/xsds/shopfloor/AddOrUpdateTotalExpenses.xsjs",
									contentType : "application/json",
									data : JSON
											.stringify(createJSONData),
									dataType : "json",
									beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
										console.log("Result==>",
												response);
										
										
										oDialog.close();
										loadExpenses();
										
										/*addFoodExpenses(selectedExpensesDataId);
										addTravelExpenses(selectedExpensesDataId);
										
										loadFoodData();
										loadTravelData();*/
									    
										//ServerResponse.setText("Travel data inserted Successfully ID==>>"+response);
										
									},
									
									error : function(response) {
										console.log(
												"Request Failed==>",
												response);
										if (response.responseText
												.indexOf('<html>') == -1)
											console.log(response.responseText);
										else
											console.log("Invalid Service Name");
									},

								});
						
						    	
						    	}
						    	
						    }
						  
						   TravelTable.attachSelectionChange(function(oEvent){
						   
							  						   
						   });
						   
						
						   
						   ExpensesTable.attachSelectionChange(function(oEvent){
					
							var selectedRowIndex = oEvent.getParameter("listItem");
							
							//selectedExpensesData= selectedRowIndex.getBindingContext().getProperty("ExpensesDataId");
							
							selectedProjectName = selectedRowIndex.getBindingContext().getProperty("ProjectName");
							selectedProjectStage = selectedRowIndex.getBindingContext().getProperty("ProjectStage");
							selectedEmployeeName = selectedRowIndex.getBindingContext().getProperty("EmployeeName");
							selectedTravelExpenses = selectedRowIndex.getBindingContext().getProperty("TravelExPenses");
							selectedTotalExpenses = selectedRowIndex.getBindingContext().getProperty("TotalExpenses");
							selectedFoodExpenses = selectedRowIndex.getBindingContext().getProperty("FoodExpenses");
							selectedMiscellanousExpenses = selectedRowIndex.getBindingContext().getProperty("MiscellanousExpenses");
							selectedAccommodationExpenses = selectedRowIndex.getBindingContext().getProperty("AccomidationExpenses");
							selectedVehicleExpenses = selectedRowIndex.getBindingContext().getProperty("VehicleExpenses");
							selectedVehicleTravelDate = selectedRowIndex.getBindingContext().getProperty("VehicleTravelDate");
							selectedVehicleType = selectedRowIndex.getBindingContext().getProperty("VehicleType");
							selectedNumberOfKms = selectedRowIndex.getBindingContext().getProperty("NumberOfKms");
							selectedNameOfTheHotel = selectedRowIndex.getBindingContext().getProperty("NameOfTheHotel");
							selectedNumberOfDays = selectedRowIndex.getBindingContext().getProperty("NumberOfDays");
							selectedExpensesDataId = selectedRowIndex.getBindingContext().getProperty("ExpensesDataId")+"";
							selectedStatus= selectedRowIndex.getBindingContext().getProperty("Status");
							
						
							Detailscontainer = new sap.ui.layout.VerticalLayout({
	                        		content:[
	                        		         
							selectedExpensesDataIdlbl.setText("ExpensesDataId :"+selectedExpensesDataId),
							selectedProjectNamelbl.setText("Project Name : "+selectedProjectName),
							selectedProjectStagelbl.setText("Project Stage : "+selectedProjectStage),
							selectedEmployeeNamelbl.setText("Employee Name : "+selectedEmployeeName),
							selectedStatuslbl.setText("Status : "+selectedStatus),
							selectedMiscellanousExpenseslbl.setText("Miscellanous Expenses:"+selectedMiscellanousExpenses),
							selectedNameOfTheHotellbl.setText("Name Of The Hotel : "+selectedNameOfTheHotel),
							selectedNumberOfDayslbl.setText("Number Of Days : "+selectedNumberOfDays),
							selectedAccommodationExpenseslbl.setText("Accommodation Expenses : " +selectedAccommodationExpenses+"/-"),
							
							
							
							selectedVehicleTypelbl.setText("Vehicle Type : "+selectedVehicleType),
							selectedVehicleTravelDatelbl.setText("Vehicle Travle Date : "+selectedVehicleTravelDate),
							selectedNumberOfKmslbl.setText("Number Of Kms : "+selectedNumberOfKms),
							selectedVehicleExpenseslbl.setText("Vehicle Expenses  : "+selectedVehicleExpenses+"/-")
							
							  ]});
							
							
							vehicleexpenseslabel.setText("Vehicle Expenses  : "+selectedVehicleExpenses+"/-");
						    totalexpenseslabel.setText("Total  Expenses  : "+selectedTotalExpenses+"/-");
					        travelexpenseslabel.setText("Travel  Expenses : "+selectedTravelExpenses+"/-");
							foodexpenseslabel.setText("Food Expenses  : "+selectedFoodExpenses+"/-");
							accommodationexpenseslabel.setText("Accommodation Expenses :"+selectedAccommodationExpenses+"/-");
							Mscexpenseslabel.setText("Miscellaneous Expenses : "+selectedMiscellanousExpenses+"/-");
							
							loadTravelData();
							loadFoodData();
							
							oDialog.setContentWidth("1%");
							oDialog.open();
							
							
								
							});
						
					return vbox;
					}
			  }
			});
