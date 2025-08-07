ValidationRegex = {
		ATA_201_ALPHA_NUMERIC:/^[0-9./]*$/i,
		ATA_202_NUMERIC:/^[0-9 ]*$/,
		ATA_203_ALPHABETSNUMERIC:/^[a-z0-9 ]*$/i,
		ATA_204_EMAIL:/^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i,
		ATA_205_FLOAT: /(\d{1,2}\.(?=\d{1,2}))/,
		ATA_206_ALPHA_NUMERIC_WITH_PUNCTUATION : /^(?=.*[A-Z0-9])[\w.,?!"'\/$ ]+$/i,
		//ATA_207_PLUS_SYMBOL_WITH_NUMBER : /^\+?([0-9]{2})\)?[-. ]?([0-9]{6})[-. ]?([0-9]{6})$/,
		ATA_207_PLUS_SYMBOL_WITH_NUMBER : /^\+?[0-9 ]*$/,	 
};



sap.ui
		.jsview(
				"app.view.EmployeeExpenses",
				{
					getControllerName : function() {
						return "app.view.EmployeeExpenses";
					},
					createContent : function(oController) {
						
						
						   var ExpensesReportPage = new sap.m.Page({
							     
							  	  title:"Employee Expenses",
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
							      content: [
							               getControls()]
							        }).addStyleClass("BackgroundStyle");
							   // createPartMaster 

							  return ExpensesReportPage;	
							  function getControls() {
						
						var oRB1=null;
						var oRB2=null;
						var oBG=null;
						var totalamount=[0,0,0,0,0];
						var MscFlag=false;
						var MiscellaneousTF=null;
						var TraveledToTF=null;
						var TravelEndDate=null;
						var TravelStartDate=null;
						var addTravelDataDialog=null;
						var selectedExpensesDataId=null;
						var selectedTravelStartDate = null;
						var selectedTravelEndDate = null;
						var selectedTraveledFrom = null;
						var selectedTraveledTo = null;
						var selectedTraveledBy = null;
						var selectedTravelBillAmount = null;
						var selectedComments=null;
						var selectedFoodDataTempId=null;
					    var selectedFoodDate=null;
					    var selectedFoodType=null;
						var selectedNameOfTheResturant=null;
					    var selectedBillAmount=null;		  
						var selectedEmployeeFoodExpensesId=null;
						var selectedEmployeeTravelExpensesId=null;
						var TransportCombo=null;
						var traveledChargesFlag=false;
						var traveledToTFFlag=false;
					    var numericValidationRegex = /^\d+$/;
					    var alphabetValidation=/^[a-zA-Z ]*$/;
				        var travelexpenseslabel=null;
						var ExpensesDataModel=null;		  
						var oItem1=null;
						var oItem2=null;
						var oItem3=null;
						var oItem4=null;
						var ExpensesDataTable=null;		  
						var ExpensesDataTemplate=null;
                        var traveledfromTFFlag=null;
					    var submitButton1=null;
						var CreateTravelDataBtn="";
						var foodexpenseslabel="";
						var accommodationexpenseslabel="";
						var vehicleexpenseslabel="";
						var Mscexpenseslabel="";
						var totalexpenseslabel="";
						var FoodHotelTF=null;
						var FoodData=null;
						var FoodDate=null;
						var numberKmsFlag=null;
						var HotelNameTF=null;
						var HoltelNameTFFlag=false;
						var NumberOfDaysFlag=null;
						var NumberOfDays=null;
						var TotalAmountTF=null;
						var TotalFoodExpenses=null;
						var TotalTravelExpenses=null;
						var selectedVehicleType=null;
						var FoodCombo=null;
						var FoodCost=null;
						var FoodCostFlag=false;
						var HotelCost=null;
						var selectedTravelExpenses="";
						var selectedFoodExpenses="";
						var selectedAccommodationExpenses="";
						var selectedVehicleExpenses="";
						var selectedMiscelleanousExpenses="";
						var travelStartDateLabel="";
						var travelEndDatelabel="";
						var TraveledFromlabel="";
						var TraveledTolabel="";
						var TraveledBylabel="";
						var TravelBillAmountlabel="";
						var FoodDateLabel="";
						var FoodTypelabel="";
						var ResturantNamelabel="";
						var BillAmountlabel="";
						var selectedTravelDataTempId="";
						var selectedFoodDataTempId="";
						var submitButton=null;
						var OkButton=null;
						var ProjectNameLabel = null;
						var ProjectNameCombo = null;
						var ProjectStageLabel = null;
						var ProjectStageCombo = null;
						var pullToRefresh=null;
						var removeFoodDataDialog=null;
						var removeTravelDataDialog=null;
						var submitButton1=null;
						var TravelDataTable=null;
						var TraveledFromTF=null;
						var TravelToTF=null;
						var numberKms=null;
						var vehicleCost=null;
						var numberOfKmslabel=null;
						var VehicleCostlabel=null;
						var removeFoodDataDialog1=null;
						var FoodDataTemp=null;
						var TravelDataTemp=null;
						var vcontainer=null;
						var vcontainer1=null;
						var HotelNameTFFlag=false;
						var selectedTotalExpenses=null; 
						var selectedCommentslabel=null;
						var selectedStatuslabel=null;
						var selectedStatus=null;
						var vehiclepanel=null;
						var panel=null;
						var differencedays="";
						var checkeditexpenses="";
						var checkfoodeditexpenses="";
						var VehicleTravelDatelabel="";
                        var VehicleTravelDate="";
                        var selectedVehicleTravelDate="";
						var stdate=null;
						var edate=null;
						//var vehtraveldateflg=true;
						var vehtrdate=null;
						var vehdatevalue="";
						var selfooddate=null;
						
						CreateFoodDataBtn = new sap.m.Button({
                           text: "Add Food Data",
	                          tap: addFoodData

	                   }).addStyleClass("buttonStyle");
						
						CloseFoodDataBtn = new sap.m.Button({

	                          text: "Close",
	                          
                              tap:closeFoodD

	                   }).addStyleClass("buttonStyle");
						
						
					
						
						CloseTravelDialogBtn = new sap.m.Button({

	                     	 

	                          text: "Close",

	                          tap: closeTravelD

	                   }).addStyleClass("buttonStyle");
						
						
						CreateTravelDataBtn = new sap.m.Button({
							text: "ADD",
	                        tap: addTravelData
	                    }).addStyleClass("buttonStyle");
						
						RemoveTravelDataBtn = new sap.m.Button({

	                          text: "Remove",
	                          tap: RemoveTravelData

	                   }).addStyleClass("buttonStyle");
						
						
						CloseDataBtn = new sap.m.Button({

	                          text: "Close",
	                          tap: closeTravelData

	                   }).addStyleClass("buttonStyle");

						editFoodDataBtn=new sap.m.Button({
							text:"Edit",
						    tap: editFoodDetails
						}).addStyleClass("buttonStyle");
						
						editTravelDataBtn=new sap.m.Button({
							text:"Edit",
						    tap: editTravelDetails
						}).addStyleClass("buttonStyle");
						
						
						RemoveFoodDataBtn = new sap.m.Button({

	                          text: "Remove",
	                          tap: RemoveFoodData

	                   }).addStyleClass("buttonStyle");

						
						CloseFoodDataBtn1 = new sap.m.Button({

	                          text: "Close",
	                          tap: closeFoodData

	                   }).addStyleClass("buttonStyle");
						
						
						function closeTravelData(){
							removeTravelDataDialog.close();
							loadTravelData();
						}
						
						function closeFoodData(){
							removeFoodDataDialog.close();
							loadFoodData();
						}
						CloseExpensesDataBtn1 = new sap.m.Button({

	                          text: "Close",
	                          tap: closefun

	                   }).addStyleClass("buttonStyle");
						
						
						var EditButton = new sap.m.Button({

	                          text: "Edit",
	                          tap:editExpenses,

	                   }).addStyleClass("buttonStyle");
						
						oDialog = new sap.m.Dialog({

	                          title:"Details of Expenses",
	                          modal: true,
                              contentWidth:"1em",

	                          buttons: [CloseExpensesDataBtn1],

	                   content:[
	                            
	                            vcontainer = new sap.ui.layout.VerticalLayout({
	                        		content:[
	                        		         
	                        		         
	                                         totalexpenseslabel= new sap.m.Label({text:"Total Expenses:"+selectedTotalExpenses}).addStyleClass("label2"),

	             	                          travelexpenseslabel= new sap.m.Label({text:"Travel Expenses:"+selectedTravelExpenses}).addStyleClass("label2"),
	             	                          foodexpenseslabel=new sap.m.Label({text:"Food Expenses:"+selectedFoodExpenses}).addStyleClass("label2"),
	             	                          
	             	                          accommodationexpenseslabel=new sap.m.Label({text:"Accommodation Expenses:"+selectedAccommodationExpenses}).addStyleClass("label2"),
	             	                          vehicleexpenseslabel=new sap.m.Label({text:"Vehicle Expenses:"+selectedVehicleExpenses}).addStyleClass("label2"),
	             	                          Mscexpenseslabel=new sap.m.Label({text:"Miscelleanous Expenses:"+selectedMiscelleanousExpenses}).addStyleClass("label2"),
	             	                         selectedCommentslabel=new sap.m.Label({text:"Comments:"+selectedComments}).addStyleClass("label2"),
	             	                        selectedStatuslabel=new sap.m.Label({text:"Status:"+selectedStatus}).addStyleClass("label2"),
	             	                         EditButton
	             	                         
	                        		         
	                        		         ]}),

	                            ]});
						
						
						
						
						
						
						///////////////////////////////
						

						removeTravelDataDialog = new sap.m.Dialog({

	                    	  

	                          title:"Travel Details",

	                          modal: true,

	                          contentWidth:"1em",

	                          buttons: [ RemoveTravelDataBtn,CloseDataBtn ],

	                   content:[
	                        vcontainer = new sap.ui.layout.VerticalLayout({
	                        		content:[
	                        		         
                                   travelStartDateLabel= new sap.m.Label({text:"Select Date:"}).addStyleClass("label2"),
                                   travelEndDatelabel= new sap.m.Label({text:"Select Date:"}).addStyleClass("label2"),
                                   TraveledFromlabel= new sap.m.Label({text:"Select Date:"}).addStyleClass("label2"),
                                   TraveledTolabel= new sap.m.Label({text:"Select Date:"}).addStyleClass("label2"),
                                   TraveledBylabel= new sap.m.Label({text:"Select Date:"}).addStyleClass("label2"),
                                   TravelBillAmountlabel = new sap.m.Label({text:"Select Date:"}).addStyleClass("label2"),	         
                                   editTravelDataBtn,         
	                        		         
	                        		         ]}),
	                        		         
	                        		         ]});
	                            
	                           
                          		
						
						
						
						//////////////////////////////////////////////////////////////
						
						
						removeFoodDataDialog = new sap.m.Dialog({

	                    	  

	                          title:"Food Details",

	                          modal: true,

	                          contentWidth:"1em",

	                          buttons: [ RemoveFoodDataBtn,CloseFoodDataBtn1 ],

	                   content:[
                            vcontainer1 = new sap.ui.layout.VerticalLayout({
	                  content:[
	         
	                            FoodDateLabel= new sap.m.Label({text:"Select Date:"}).addStyleClass("label2"),
                                FoodTypelabel= new sap.m.Label({text:"Select Date:"}).addStyleClass("label2"),
                                ResturantNamelabel= new sap.m.Label({text:"Select Date:"}).addStyleClass("label2"),
                                BillAmountlabel= new sap.m.Label({text:"Select Date:"}).addStyleClass("label2"),         
	         
                                editFoodDataBtn,
	         ]}),
	                            
	                          
	                         ]});
//////////////////////////////////////////////////////////////////////////						
						
						TotalFoodExpensesLabel = new sap.m.Text({text:"Total Food Expenses:"}).addStyleClass("label2");
			      			
		 					
			      			TotalFoodExpenses=new sap.m.Input({
								width : '200px',
								enabled : false,
								change:function(){
									
									totalamount[3]=parseFloat(TotalFoodExpenses.getValue());
									FoodPanel.setHeaderText("Food Expenses :"+TotalFoodExpenses.getValue()+"/-");
				            		calculate(); 
                                    }
							});
						
						
//////////////////////////////////////////////////////////////						
						addFoodDataDialog = new sap.m.Dialog({

	                    	  

	                          title:"Add Food Details",

	                          modal: true,

	                          contentWidth:"1em",

	                          buttons: [ CreateFoodDataBtn,CloseFoodDataBtn ],

	                   content:[
	                            
	                           
                            FoodDatelabel= new sap.m.Label({text:"Select Date:"}).addStyleClass("label2"),
                            FoodDate=new sap.m.DatePicker({
	                        	  change:function(){
	                        		  
	                        		  selfooddate=new Date(FoodDate.getValue());
	                        		  
	                        		  console.log("issssss"+FoodDate.getValue());
	                        		  
	                        		  if(!FoodDate.getValue().match(ValidationRegex.ATA_201_ALPHA_NUMERIC)){
	                        			  FoodDate.setValueState(sap.ui.core.ValueState.Error);
	                        			  sap.m.MessageToast.show("Please Select Valid Date Format");
	                        		  }
	                        		  else{
	                        		  
	                        		  if(FoodDate.getDateValue()!=""){
	                        		  
	                        			  console.log(FoodDate.getDateValue());
	                        		  
	                        			  var startdate=new Date(FoodDate.getDateValue());
	                        		  
	                        			  if(!(startdate.getTime()<=new Date().getTime())){
	                        			  FoodDate.setValueState(sap.ui.core.ValueState.Error);
	                        			  sap.m.MessageToast.show("Date is Not Valid");
	                        		  }else{
	                        			  
	                        			  FoodDate.setValueState(sap.ui.core.ValueState.Success);
	                        		 
	                        		  }}else{
	                        			  
	                        			  FoodDate.setValueState(sap.ui.core.ValueState.Error);
	                        			  sap.m.MessageToast.show("Date is Not Valid");
	                        		  }
	                        		  
	                        		  }
	                        		  }}),
	                        		  
	                        		  FoodCombolabel= new sap.m.Label({text:"Select Food:"}).addStyleClass("label2"),  
	                        		  FoodCombo = new sap.m.Select({width:'200px'}),
	                        		  Resturantlabel= new sap.m.Label({text:"Resturant Name:"}).addStyleClass("label2"),  
	                        		  FoodHotelTF=new sap.m.Input({
											width : '200px',
											enabled : true,
											change:function(){
							            		 
												FoodHotelTFFlag = false;
											var currentValue = this.getValue();
											this
													.setValueState(sap.ui.core.ValueState.Error);
											if (currentValue.trim() == "")
												sap.m.MessageToast.show("This Field Cannot Be Empty");
											
											////else if (!alphabetValidation.test(currentValue))
												
												////sap.m.MessageToast.show("only alphabets are allowed");
														

											else {
												
												this.setValueState(sap.ui.core.ValueState.Success);
													
												FoodHotelTFFlag = true;
												FoodCost.focus();
											}
											}
										}),
										
										 FoodCostlabel= new sap.m.Label({text:"Bill Amount:"+selectedTravelExpenses}).addStyleClass("label2"),
										 FoodCost=new sap.m.Input({
											width : '200px',
											enabled : true,
											change:function(){
							            		 
												FoodCostFlag = false;
											var currentValue = this.getValue();
											this
													.setValueState(sap.ui.core.ValueState.Error);
											if (currentValue.trim() == "")
												sap.m.MessageToast.show("This Field Cannot Be Empty");
											
											else if (!numericValidationRegex.test(currentValue))
												
												sap.m.MessageToast.show("Only Numerical Values are Allowed");
														

											else {
												
												this.setValueState(sap.ui.core.ValueState.Success);
													
												FoodCostFlag = true;
											}
											}
											
										}),
										
	                        ]});
						
						 VehicleTravelDatelabel=new sap.m.Label({text:"Select Date:"}).addStyleClass("label2"),
                         VehicleTravelDate=new sap.m.DatePicker({
                       	  change:function(){
                       		  
                       		  
                       		  console.log("VehicleTravelDate issssss"+VehicleTravelDate.getValue());
                       		vehdatevalue=VehicleTravelDate.getValue();
                       		  
                       		vehtrdate=new Date(VehicleTravelDate.getDateValue());
                       		  
                       		  
                       		 
                       		  
                       	  }
                         }),
                         
						
						
						
						
						
						
						
						
                         
						
						numberOfKmslabel= new sap.m.Label({text:"Number Of Kms:"}).addStyleClass("label2");
						numberKms=new sap.m.Input({
								width : '200px',
								enabled : true,
								change:function(){
				            		 
									numberKmsFlag = false;
								var currentValue = this.getValue();
								this
										.setValueState(sap.ui.core.ValueState.Error);
								if (currentValue.trim() == "")
									sap.m.MessageToast.show("This Field Cannot Be Empty");
								
								else if (!numericValidationRegex.test(currentValue))
									
									sap.m.MessageToast.show("Only Numerical Values are Allowed");
											

								else {
									
									this.setValueState(sap.ui.core.ValueState.Success);
									  var v=parseFloat(numberKms.getValue())*10;
					        		  console.log(v);
					        		  vehicleCost.setValue(v);
					        		  vehicleCost.fireChange();	
									numberKmsFlag = true;
								}
								
								if(currentValue==0){
									VehicleTravelDate.setValue("");
								}
								
								}
								
							}).addStyleClass("buttonStyle");
						
						VehicleCostlabel= new sap.m.Label({text:"Total Vehicle Expenses:"}).addStyleClass("label2");
						vehicleCost=new sap.m.Input({
							width : '200px',
							enabled : true,
							change:function(){
			            		 
								vehicleCostFlag = false;
							var currentValue = this.getValue();
							this
									.setValueState(sap.ui.core.ValueState.Error);
							if (currentValue.trim() == "")
								sap.m.MessageToast.show("This Field Cannot Be Empty");
							
							else if (!numericValidationRegex.test(currentValue))
								
								sap.m.MessageToast.show("Only Numerical Values are Allowed");
										

							else {
								
								this.setValueState(sap.ui.core.ValueState.Success);
								totalamount[0]=vehicleCost.getValue();
			            		console.log(totalamount[0]);
			            		calculate();	
			            		VehicleDataPanel.setHeaderText("Vehicle Expenses : "+vehicleCost.getValue()+"/-");
			            		vehicleCostFlag = true;
							}
							}
							
						}).addStyleClass("buttonStyle");

					  
						TravelPanel =   new sap.m.Panel({
				        	 
	                          headerText:'Travel Expenses: ',
	                          expandable:true,
	                          expanded:false,
	                          width:'auto',
	                          expand:function(){
	                        	  
	                        	  console.log(TravelPanel.getExpanded());
	                        	  if(TravelPanel.getExpanded()){
	                        	  OthersPanel.setExpanded(false);
	                        	  AccommodationPanel.setExpanded(false);
	                        	  VehicleDataPanel.setExpanded(false);
	                        	  FoodPanel.setExpanded(false);
	                        	  }
	                          },
			                  content: [

			                       new sap.ui.layout.VerticalLayout({
			           	                  content:[
			           	         


                           submitButton1 = new sap.m.Button({text: 'Add Travel Details',width : '160px', 
                              type: sap.m.ButtonType.Accept
,                                        press: TravelDailogOpen
                              }).addStyleClass("buttonStyle"),   
			           	         ]}),




			                             
                          TravelDataTable = new sap.m.Table({
				      				    growing : true,
				      				    growingThreshold: 3,
				      				    width : "1500px",
				      				    inset : false,
				      				    mode: "SingleSelectLeft",
				      				    showUnread : true,
				      				    growingScrollToLoad : false,
				      				    selectionChange:function(oEvent) {
				      				    	
				      				    
				      				    }
				      				    }),
				      				    scroll = new sap.m.ScrollContainer({
		      				 				  
			                            	 width : screen.width+"px",
			                                 horizontal : true,
			                                 vertical : true,
			                                 		                            	 
		      				 					  
		      				 					}),
		      				 					scroll.addContent(TravelDataTable), 
			                      ],
		                             width: screen.width+"px",
		                            
		                             }).addStyleClass("panelStyle");				
						
					    TotalTravelExpensesLabel = new sap.m.Text({text:"Total Travel Expenses:"}).addStyleClass("label2"),      
						TotalTravelExpenses=new sap.m.Input({
							width : '200px',
							enabled : false,
							change:function(){
			            		 
								totalamount[4]=parseFloat(TotalTravelExpenses.getValue());
								TravelPanel.setHeaderText("Travel Expenses :"+TotalTravelExpenses.getValue()+"/-");	
								calculate();									
				            		}
							
						});

					    
					    addTravelDataDialog = new sap.m.Dialog(
					    {
					    	title:"Add Travel Data",
		                    modal: true,
		                    contentWidth:"1em",
		                    buttons: [CreateTravelDataBtn,CloseTravelDialogBtn],
		                    content:[
		                             transportlabel= new sap.m.Label({text:"Select Transport:"}).addStyleClass("label2"),
		                             TransportCombo = new sap.m.Select({width:'200px'}),
		                             taveledFromlabel= new sap.m.Label({text:"Traveled From:"}).addStyleClass("label2"),
		                             TraveledFromTF=new sap.m.Input(
		                             {
		                            	 width : '200px',
		                            	 enabled : true,
		                            	 change:function(){
		                            		 traveledfromTFFlag = false;
		                            		 var currentValue = this.getValue();
		                            		 this.setValueState(sap.ui.core.ValueState.Error);
		                            		 if (currentValue.trim() == ""){
		                            			 sap.m.MessageToast.show("This Field Cannot Be Empty");
		                            		 }else if (!alphabetValidation.test(currentValue)){
		                            			 sap.m.MessageToast.show("only alphabets are allowed");
		                            		 }else {
		                            			 this.setValueState(sap.ui.core.ValueState.Success);
		                            			 traveledfromTFFlag = true;
		                            			 TraveledToTF.focus();
		                            		 }
		                            	 }
								}),
								
								
								 taveledTolabel= new sap.m.Label({text:"Traveled To:"}).addStyleClass("label2"),
		                         TraveledToTF=new sap.m.Input({
										width : '200px',
										enabled : true,
										change:function(){
						            		 
											traveledToTFFlag = false;
										var currentValue = this.getValue();
										this
												.setValueState(sap.ui.core.ValueState.Error);
										if (currentValue.trim() == "")
											sap.m.MessageToast.show("This Field Cannot Be Empty");
										
										else if (!alphabetValidation.test(currentValue))
											
											sap.m.MessageToast.show("only alphabets are allowed");
													

										else {
											
											this.setValueState(sap.ui.core.ValueState.Success);
												
											traveledToTFFlag = true;
											TravelStartDate.focus();
										}
										}
									}),
									
								
	                          TravelStartDatelabel=new sap.m.Label({text:"Travel Start Date:"}).addStyleClass("label2"),
	                          TravelStartDate=new sap.m.DatePicker({
	                        	  change:function(){
	                        		  stdate=new Date(TravelStartDate.getValue());
	                        		  console.log("TravelStartDate issssss"+TravelStartDate.getValue());
	                        		  if(TravelStartDate.getDateValue()!=""){
	                        			  
	                        			  
	                        			  if(!TravelStartDate.getValue().match(ValidationRegex.ATA_201_ALPHA_NUMERIC)){
	                        				  TravelStartDate.setValueState(sap.ui.core.ValueState.Error);
		                        			  sap.m.MessageToast.show("Travel Start Date is Not Valid");
		                        		  }else{
		                        			  TravelStartDate.setValueState(sap.ui.core.ValueState.Success);
	                        			  //////////////////////////////
	                        		  
	                        		   //////////////////////////////////
	                        		  
	                        		  var startdate=new Date(TravelStartDate.getDateValue());
	                        		  if(!(startdate.getTime()<=new Date().getTime())){
	                        			  
	                        			  sap.m.MessageToast.show("Travel Start Date is Not Valid");
	                        			  TravelStartDate.setValueState(sap.ui.core.ValueState.Error);
	                        			  
	                        		  }else
	                        		  {
	                        			  TravelStartDate.setValueState(sap.ui.core.ValueState.Success);
	                        			  TravelEndDate.focus();
	                        		  }
	                        		  }
	                        		  }else{
	                        			  
	                        			  sap.m.MessageToast.show("Date is Not Valid");
	                        			  TravelStartDate.setValueState(sap.ui.core.ValueState.Error);
	                        		  }
	                        		  
	                        	  }
	                          }),
	                          
	                          
	                          
	                          TravelEndDatelabel=new sap.m.Label({text:"Travel End Date:"}).addStyleClass("label2"),
	                          TravelEndDate=new sap.m.DatePicker({
	                        	  editable:true,
                                  change:function(){
                                	  
                                	  edate=new Date(TravelEndDate.getValue());
                                	  
                                	 /* var enddate=TravelEndDate.getValue();
	                        		  var startdate=TravelStartDate.getValue();
	                        		  console.log("enddate isssssssss"+enddate);
	                        		  console.log("startdate isssssssss"+startdate);
	                        		  
                                	  
	                        		  var date1 = new Date(startdate);
	                        		  var date2 = new Date(enddate);
	                        		  
	                        		 
	                        		  var timeDiff = Math.abs(date2.getTime() - date1.getTime());
	                        		  var diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24)); 
	                        		  differencedays=diffDays;
	                        		  
	                        		  console.log("differencedays isssssss"+differencedays);*/
                                	  if(TravelStartDate.getDateValue()!=""){
                                	  
	                        		  console.log(TravelEndDate.getValue());
	                        		  
	                        		  if(!TravelEndDate.getValue().match(ValidationRegex.ATA_201_ALPHA_NUMERIC)){
	                        			  TravelEndDate.setValueState(sap.ui.core.ValueState.Error);
	                        			  sap.m.MessageToast.show("Travel End Date is Not Valid");
	                        		  }
	                        		  else{
	                        			  TravelEndDate.setValueState(sap.ui.core.ValueState.Success);
	                        		  var enddate=new Date(TravelEndDate.getDateValue());
	                        		  var startdate=new Date(TravelStartDate.getDateValue());
	                        			  TravelEndDate.setValueState(sap.ui.core.ValueState.Success);
	                        			  traveledChargesTF.focus();
                               	  }
                                	  }else{
                                		  
                                		  TravelEndDate.setValueState(sap.ui.core.ValueState.Error);
	                        			  sap.m.MessageToast.show("Date is Not Valid");
                                		  
                                	  }
                                	  
	                        	  }
	                          }),
	                          
	                         
	                          traveledChargesLabel= new sap.m.Label({text:"Travel Charges:"}).addStyleClass("label2"),
		                         traveledChargesTF=new sap.m.Input({
										width : '200px',
										enabled : true,
										change:function(){
						            		 
											traveledChargesFlag = false;
										var currentValue = this.getValue();
										this
												.setValueState(sap.ui.core.ValueState.Error);
										if (currentValue.trim() == "")
											sap.m.MessageToast.show("This Field Cannot Be Empty");
										
										else if (!numericValidationRegex.test(currentValue))
											
											sap.m.MessageToast.show("Only Numerical Values are Allowed");
													

										else {
											
											this.setValueState(sap.ui.core.ValueState.Success);
												
											traveledChargesFlag = true;
										}
										}
										
									}),
							]});


						
						var vbox = new sap.m.VBox({
							items : [
							       
							         
							         pullToRefresh=new sap.m.PullToRefresh({
								
								 refresh: function(){
									 refresh();
									 pullToRefresh.hide();
								
						
								     }  
									    }),

									    ProjectNameLabel = new sap.m.Text({text:" Select Project:"}).addStyleClass("label1"),
									    ProjectNameCombo	= new sap.m.Select({placeholder: "Select Project Name",width:'250px'}),
									   
									    ProjectStageLabel = new sap.m.Text({text:"Select Stage:"}).addStyleClass("label1"),
									    ProjectStageCombo	= new sap.m.Select({placeholder: "Select Project Stage",width:'250px'}),
	         
									   

							   TravelPanel,
							  								 VehicleDataPanel =   new sap.m.Panel({
						        	 
						        	  headerText:'Vehicle Expenses: 0/-',
			                          expandable:true,
			                          expanded:false,
			                          background:'#f2f2f2',
			                          width:'1500px',
			                          expand:function(oEvent){
			                        	
			                        	  console.log(VehicleDataPanel.getExpanded());
			                        	  if(VehicleDataPanel.getExpanded()){
			                              OthersPanel.setExpanded(false);
			                        	  AccommodationPanel.setExpanded(false);
			                        	  FoodPanel.setExpanded(false);
			                        	  TravelPanel.setExpanded(false);
			                        	  }
			                          },
					                  content: [
								 VBlock = new sap.ui.layout.VerticalLayout({
									 backgroundDesign :'Solid',
									 background:'#11111', 
								 content:[								
								  
								  
								  oBG = new sap.m.RadioButtonGroup({
					                
					                columns: 6,
					                buttons: [
					                oRB1=new sap.m.RadioButton({
					                    text: "Personal",
					                    select:function(){
					                    	
					                    	 var oUIBlock = new sap.ui.layout.VerticalLayout({});
					                    	vehiclepanel.removeAllContent();
					                    	
					                    	oUIBlock.addContent(VehicleTravelDatelabel);
											oUIBlock.addContent(VehicleTravelDate);
					                    	
											oUIBlock.addContent(numberOfKmslabel);
											oUIBlock.addContent(numberKms);
					                    	oUIBlock.addContent(VehicleCostlabel);
					                    	oUIBlock.addContent(vehicleCost);
					                    	vehicleCost.setEnabled(false);
					                    	numberKms.focus();
					                    	vehiclepanel.addContent(oUIBlock);
					                    }
					                }).addStyleClass("radioStyle"),
					                oRB2=new sap.m.RadioButton({
					                    text: "Rent",
					                    select:function(){
					                    	
					                    	 var oUIBlock = new sap.ui.layout.VerticalLayout({});
					                    	 
					                    	vehiclepanel.removeAllContent();
					                    	oUIBlock.addContent(VehicleTravelDatelabel);
											oUIBlock.addContent(VehicleTravelDate);
											
					                    	oUIBlock.addContent(VehicleCostlabel);
					                    	oUIBlock.addContent(vehicleCost);
					                    	vehiclepanel.addContent(oUIBlock);
					                    	vehicleCost.setEnabled(true);
					                    	vehicleCost.setValue(0);
					                    	vehicleCost.focus();
					                    	numberKms.setValue("");
					                    }
					                }).addStyleClass("radioStyle")]
								}).setSelectedIndex(0),		
								vehiclepanel=new sap.m.Panel(),
								]}),
								]}).addStyleClass("panelStyle"),
				      				 					
								
								FoodPanel =   new sap.m.Panel({
											        	 
				 							        	  headerText:'Food Expenses : ',
				 				                          expandable:true,
				 				                          expanded:false,
				 				                          width:'auto',  
				 				                         expand:function(){
				 				                        	  console.log(FoodPanel.getExpanded());
								                        	  if(FoodPanel.getExpanded()){
								                        		  
								                        		  OthersPanel.setExpanded(false);
								                        		  AccommodationPanel.setExpanded(false);
								                        	  VehicleDataPanel.setExpanded(false);
								                        	  TravelPanel.setExpanded(false);
								                        	  
								                        	  }},
										                   content: [
										                             
										                             new sap.ui.layout.VerticalLayout({
											           	                  content:[
											           	         


											           	     				AddFoodButton = new sap.m.Button({text: 'Add Food Details', 
											           	     				    type: sap.m.ButtonType.Accept
											           	     				    ,press: FoodDailogOpen
											           	     				  }).addStyleClass("buttonStyle"), 											           	         
											           	     				  ]}),



										                             
				                                         FoodDataTable = new sap.m.Table({
											      				    growing : true,
											      				    growingThreshold: 3,
											      				    width : "1500px",
											      				    inset : false,
											      				    mode: "SingleSelectLeft",
											      				    showUnread : true,
											      				    growingScrollToLoad : false,
											      				    selectionChange:function(oEvent) {
											      				    	
											      				    
											      				    }
											      				    }),FoodTableScroll = new sap.m.ScrollContainer({
									      				 				  
										                            	 width : screen.width+"px",
										                                 horizontal : true,
										                                 vertical : true,
										                                 		                            	 
									      				 					  
									      				 					}),
									      				 					FoodTableScroll.addContent(FoodDataTable),		 					
								 
										                      ],
									                             width: screen.width+"px",
									                            
									                             }).addStyleClass("panelStyle"),
									                             	      	
								      				 					
                                       					
								      				 					
//////////////////////////////////////////////////////								      				 					
								      				 	
								      				 					
								      				 					
								      				 					
								      				 					
								      				 					
								      				 					
								      				 					
								      				 ///////////////////////////////					
								      	
								     AccommodationPanel =   new sap.m.Panel({
							        	 
							        	  headerText:'Accommodation Expenses: 0/-',
							        	  
				                          expandable:true,
				                          expanded:false,
				                          background:'#f2f2f2',
				                          width:'1500px',
				                          expand:function(){
				                        	  console.log(AccommodationPanel.getExpanded());
				                        	  if(AccommodationPanel.getExpanded()){
				                        	  HotelNameTF.focus();
				                        	  OthersPanel.setExpanded(false);
				                        	  VehicleDataPanel.setExpanded(false);
				                        	  FoodPanel.setExpanded(false);
				                        	  TravelPanel.setExpanded(false);
				                        }
				                        	  },
						                  content: [
						                         new sap.ui.layout.VerticalLayout({
						                        	 
							           	                  content:[
						                           
						                            AccomidationHeading = new sap.m.Text({text:"Name Of the Hotel:"}).addStyleClass("label2"),
								      	 HotelNameTF=new sap.m.Input({
												width : '200px',
												enabled : true,
												change:function(){
								            		 
													HotelNameTFFlag = false;
													
													if(this.getValue().toLowerCase() ==="nill"||this.getValue().toLowerCase() ==="nil"||this.getValue().toLowerCase() ==="null"){
														NumberOfDays.setValue("0");
														NumberOfDays.setEditable(false);
														HotelCost.setValue("0");
														HotelCost.setEditable(false);
														/////////////////////////////////////Rajesh
														totalamount[2]=HotelCost.getValue();
									            		calculate();
									            		
									            		console.log("Hotel cost isssss"+HotelCost.getValue());
									            		
									            		AccommodationPanel.setHeaderText("Accommodation Expenses: "+HotelCost.getValue()+"/-");
														
														
														
														
														////////////////
														
														
														
														
														
														
													}
													else{
														NumberOfDays.setEditable(true);
														HotelCost.setEditable(true);
														
												var currentValue = this.getValue();
												this
														.setValueState(sap.ui.core.ValueState.Error);
												if (currentValue.trim() == "")
													sap.m.MessageToast.show("This Field Cannot Be Empty");
												
											/*	else if (!alphabetValidation.test(currentValue))
													
													sap.m.MessageToast.show("alert(); only alphabets are allowed");*/
															

												else {
													
													this.setValueState(sap.ui.core.ValueState.Success);
														
													HotelNameTFFlag = true;
													NumberOfDays.focus();
												}
												}}
											}),
											NumberOfDaysHeading = new sap.m.Text({text:"Number Of Days:"}).addStyleClass("label2"),
											NumberOfDays=new sap.m.Input({
												width : '200px',
												enabled : true,
												change:function(){
													NumberOfDaysFlag = false;
													
													
													
												var currentValue = this.getValue();
												this
														.setValueState(sap.ui.core.ValueState.Error);
												if (currentValue.trim() == "")
													sap.m.MessageToast.show("This Field Cannot Be Empty");
												
												else if (!numericValidationRegex.test(currentValue))
													
													sap.m.MessageToast.show("Only Numerical Values are Allowed");
															

												else {
													
													this.setValueState(sap.ui.core.ValueState.Success);
													
													NumberOfDaysFlag = true;
													
													HotelCost.focus();
												}
												}
											}),
											HotelCostHeading = new sap.m.Text({text:"Accommodation Bill:"}).addStyleClass("label2"),
											 HotelCost=new sap.m.Input({
													width : '200px',
													enabled : true,
													change:function(){
									            		 
														HotelCostFlag = false;
													var currentValue = this.getValue();
													this.setValueState(sap.ui.core.ValueState.Error);
													if (currentValue.trim() == "")
														sap.m.MessageToast.show("This Field Cannot Be Empty");
													
													else if (!numericValidationRegex.test(currentValue))
														
														sap.m.MessageToast.show("Only Numerical Values are Allowed");
																

													else {
											
														this.setValueState(sap.ui.core.ValueState.Success);
														totalamount[2]=HotelCost.getValue();
									            		calculate();
									            		
									            		console.log("Hotel cost isssss"+HotelCost.getValue());
									            		
									            		AccommodationPanel.setHeaderText("Accommodation Expenses: "+HotelCost.getValue()+"/-");
														HotelCostFlag = true;
													}
													}
													
												}),
												]}),]}).addStyleClass("panelStyle"),
												

												OthersPanel =   new sap.m.Panel({
										        	 
										        	  headerText:'Other Expenses: 0/-',
										        	  
							                          expandable:true,
							                          expanded:false,
							                          background:'#f2f2f2',
							                          width:'1500px',
							                          expand:function(){
							                        	  console.log(OthersPanel.getExpanded());
							                        	  if(OthersPanel.getExpanded()){
							                        	   MiscellaneousTF.focus();
							                        	  AccommodationPanel.setExpanded(false);
							                        	  VehicleDataPanel.setExpanded(false);
							                        	  FoodPanel.setExpanded(false);
							                        	  TravelPanel.setExpanded(false);
							                        }
							                        	  },
									                  content: [
                                              new sap.ui.layout.VerticalLayout({
                                            	  
                                              content:[
												MiscellaneousTFHeading = new sap.m.Text({text:"Miscelleanous Bill:"}).addStyleClass("label2"),
												MiscellaneousTF=new sap.m.Input({
													width : '200px',
													enabled : true,
													change:function(){
									            		 
														MscFlag = false;
													var currentValue = this.getValue();
													this
															.setValueState(sap.ui.core.ValueState.Error);
													if (currentValue.trim() == "")
														sap.m.MessageToast.show("This Field Cannot Be Empty");
													
													else if (!numericValidationRegex.test(currentValue))
														
														sap.m.MessageToast.show("Only Numerical Values are Allowed");
																

													else {
														
														this.setValueState(sap.ui.core.ValueState.Success);
														
														totalamount[1]=MiscellaneousTF.getValue();
									            		calculate();	
									            		OthersPanel.setHeaderText("Other Expenses: "+MiscellaneousTF.getValue()+"/-");
									            		MscFlag = true;
													}
													}
													
												}),]})]}).addStyleClass("panelStyle"),
												
												TotalAmountHeading = new sap.m.Text({text:"Total Amount"}).addStyleClass("label2"),
												TotalAmountTF=new sap.m.Input({
		      										width : '200px',
		      										enabled : false,
				      										
		      									}),

												
												submitButton = new sap.m.Button({
													text: 'Submit', 
							                        type: sap.m.ButtonType.Accept,
							                        press:createExpenses
							                      }).addStyleClass("buttonStyle"), 

                                             panel =   new sap.m.Panel({
							                           
									                   content: [
									                             
									                      ExpensesDataTable = new sap.m.Table({
										      				    growing : true,
										      				    growingThreshold: 3,
										      				    width : "1500px",
										      				    inset : false,
										      				    mode: "SingleSelectLeft",
										      				    showUnread : true,
										      				    growingScrollToLoad : false,
										      				    selectionChange:function(oEvent) {
										      				    	
										      				    
										      				    }
										      				    }) ,
										      				  expensesScroll = new sap.m.ScrollContainer({
							      				 				  
									                            	 width : screen.width+"px",
									                                 horizontal : true,
									                                 vertical : true,
									                                 		                            	 
								      				 					  
								      				 					}),
								      				 					expensesScroll.addContent(ExpensesDataTable),
									                      ],
								                             width: screen.width+"px",
								                            
								                             }),
								                            
												
								      				 				  ],
								      	
								      				 				
								      				 				  
								      				 				  
				      				 				  
				      				 				  
				      				 				  
							justifyContent : sap.m.FlexJustifyContent.Start,
							alignItems : sap.m.FlexAlignItems.Center
						});
						
						
						var oUIBlock = new sap.ui.layout.VerticalLayout({});
						oUIBlock.addContent(VehicleTravelDatelabel);
						oUIBlock.addContent(VehicleTravelDate);
                    	oUIBlock.addContent(numberOfKmslabel);
						oUIBlock.addContent(numberKms);
                    	oUIBlock.addContent(VehicleCostlabel);
                    	oUIBlock.addContent(vehicleCost);
                    	vehiclepanel.addContent(oUIBlock);
                    	vehicleCost.setEnabled(false);
                    	
                    	
                    	
						var oItem1 = new sap.ui.core.ListItem();
			              oItem1.setText("Breakfast");
			              FoodCombo.addItem(oItem1);
			              var oItem2 = new sap.ui.core.ListItem();
			              oItem2.setText("Lunch");
			              FoodCombo.addItem(oItem2);
			              var oItem3 = new sap.ui.core.ListItem();
			              oItem3.setText("Dinner");
			              FoodCombo.addItem(oItem3);
						
						
						
						     var oItem1 = new sap.ui.core.ListItem();
	                        oItem1.setText("BUS");
	                        TransportCombo.addItem(oItem1);
	                        var oItem2 = new sap.ui.core.ListItem();
	                        oItem2.setText("Train");
	                        TransportCombo.addItem(oItem2);
	                        var oItem3 = new sap.ui.core.ListItem();
	                        oItem3.setText("Flight");
	                        TransportCombo.addItem(oItem3);
	                        var oItem4 = new sap.ui.core.ListItem();
	                        oItem4.setText("Local Transport");
	                        TransportCombo.addItem(oItem4);
						
						
						 oItem1 = new sap.ui.core.ListItem();
					     oItem1.setText("Pre Sales");
			             ProjectStageCombo.addItem(oItem1);
			             oItem2 = new sap.ui.core.ListItem();
			             oItem2.setText("Sales");
			             ProjectStageCombo.addItem(oItem2);
			             oItem3 = new sap.ui.core.ListItem();
			             oItem3.setText("Implementation");
			             ProjectStageCombo.addItem(oItem3);
			             oItem4 = new sap.ui.core.ListItem();
			             oItem4.setText("Support");
			             ProjectStageCombo.addItem(oItem4);
			             oItem5 = new sap.ui.core.ListItem();
			             oItem5.setText("All");
			             ProjectStageCombo.addItem(oItem5);
			             
			             
			             
			             /////////////////////////////////////////////////////////////////
			             ExpensesDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "ExpensesDataId"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      })); 	
			             
			             ExpensesDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Project Name"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "40%",
						      })); 
						      
						ExpensesDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Project Stage"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "40%",
						      })); 
						      
						ExpensesDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Employee Name"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "40%",
						      }));
						      
						ExpensesDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Total Expenses"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						 
						ExpensesDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Travel Expenses"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      }));
						      
						ExpensesDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Food Expenses"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "60%",
							      })); 	
						     
						ExpensesDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Accommodation Expenses"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "70%",
						      }));
					
						      
						ExpensesDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Miscellanous Expenses"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "70%",
							      })); 	
						ExpensesDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Vehicle Expenses"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      }));
						ExpensesDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Vehicle Travel Date"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      }));
						      
						ExpensesDataTable.addColumn(new sap.m.Column({
							      header: new sap.m.Label({text: "Vehicle Type"}).addStyleClass("sapMListTbl sapMLabel"),
							      hAlign : "Left",
							      popinDisplay : "Inline",
							      minScreenWidth : "XXSmall",
							      width : "50%",
							      })); 	
						ExpensesDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Comments"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      })); 	
						
						ExpensesDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Status"}).addStyleClass("sapMListTbl sapMLabel"),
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
					    		         }), new sap.m.Text({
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
					    		         }),
					    		       new sap.m.Text({
					    		        	 text: "{Comments}",
					    		        	 wrapping : false
					    		         }),
					    		         new sap.m.Text({
					    		        	 text: "{Status}",
					    		        	 wrapping : false
					    		         })
					    		         ]
					    	});
						
						
						
						function loadExpenses() {
								
							var expenses = {};
							expenses.EntityName = "ExpensesData";
								expenses.Condition=[{ColumnName : "EmployeeName",Value : sessionUserId}
								];
							
								
							
							expenses.Limit = 500;
							
							
							$.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
										contentType : "application/json",
										data : JSON.stringify(expenses),
										dataType : "json",
										async:false,
										success : function(datavalue) {
											console.log("datavalue", JSON.stringify(datavalue));
											
											
											ExpensesDataModel=new sap.ui.model.json.JSONModel();
											
											
											ExpensesDataModel.setData({contextRows: datavalue});
											ExpensesDataTable.setModel(ExpensesDataModel);
											ExpensesDataTable.bindAggregation("items", { path: "/contextRows", template : ExpensesDataTemplate});
						      				
										

										}

									});
							

						}


			             ///////////////////////////////////////////////////////////////////
			             
			             
			             FoodDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Date"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						      
			             FoodDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Food"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						      
			             FoodDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Resturant Name"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      }));
						      
			             FoodDataTable.addColumn(new sap.m.Column({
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

			             
			             
			             
			             
			             
			             
			             
			             /////////////////////////////////////////////////////////////////
			             
			             
			             
			             
			             
			             
						TravelDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Travel Start Date"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						      
						TravelDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Travel End Date"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "60%",
						      })); 
						      
						TravelDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Traveled From"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      }));
						      
						TravelDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Travel To"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      })); 
						 
						TravelDataTable.addColumn(new sap.m.Column({
						      header: new sap.m.Label({text: "Traveled By"}).addStyleClass("sapMListTbl sapMLabel"),
						      hAlign : "Left",
						      popinDisplay : "Inline",
						      minScreenWidth : "XXSmall",
						      width : "50%",
						      }));
						      
						TravelDataTable.addColumn(new sap.m.Column({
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
						
						///////////loading Projects to combo Box
						loadProjects();
						
                     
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
										async:false,
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
										if(data != null && data!="")	{
											console.log("data::::::"+data[0].AttributeValues);
	                                          var data1= data[0].AttributeValues.split(';');
												if(data1 != null && data1.length!==1){
	                                    	  for (var i = 0; i < data1.length; i++) {
													
												 ProjectNameCombo.addItem(new sap.ui.core.ListItem(
												 {
													 text : data1[i]
												 }));
	                                    	  }
	                                    	  
		                                     }else{
												sap.m.MessageToast.show("There is not assined project for login user" );
											}
										}	 
										
										}
										});
										}
                      
                      ///////add Travel Data  Dailog Box 
                      function TravelDailogOpen(){
                    	  addTravelDataDialog.open();
                      }
                      
                      
                      
                      
                      ///////add Food Data  Dailog Box
                      function FoodDailogOpen(){
                    	  addFoodDataDialog.open();
                      }
                      
                      
                      
                      ////////////load Travel Data to Table
                      loadTravelData();
						
                      function loadTravelData(){
				        	
                    	  ////alert("in loadTravelData()");
				        	
                    	  TravelDataTable.unbindAggregation();
                    	  
                    	  ////alert("after unbindAggregation");
                    	 
							var travelData = {};
							travelData.EntityName = "EmployeeTravelExpenses";
							
							if(selectedExpensesDataId!=0&&selectedExpensesDataId!=null){
								
								travelData.Condition=[{ColumnName : "ExpensesDataId",Value : selectedExpensesDataId+""}];
							
							}else{
							
							travelData.Condition=[{ColumnName : "EmployeeName",Value : sessionUserId},{ColumnName : "Status",Value : "Created"}	
							];
							}
							
							travelData.Projection = {
									EmployeeTravelExpensesId:true,
									TraveledFrom:true,
									TraveledTo : true,
									TravelStartDate:true,
									TravelEndDate : true,
									TraveledBy : true,
									EmployeeName:true,
									TravelBillAmount:true
							};

							$.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
										contentType : "application/json",
										data : JSON.stringify(travelData),
										dataType : "json",
										async:false,
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(Data1) {
											
											////alert("inside success");
											TravelDataTemp=Data1;
										    var travelExpenses=0;
										    if(Data1.length!=0){
										    	for(var i=0;i<Data1.length;i++){
										    		
										    		travelExpenses=travelExpenses+parseFloat(Data1[i].TravelBillAmount);
										    	}
										    	
										    }
										    selectedEmployeeTravelExpensesId=0;
										    TotalTravelExpenses.setValue(travelExpenses);
										    
										    console.log("travelExpenses: ",travelExpenses);
										    TotalTravelExpenses.fireChange();
											TravelDataModel=new sap.ui.model.json.JSONModel();
											
											console.log("travel details table..............",Data1);
											console.log('Checking data ',Data1);
											if(Data1.length!=0){
											stdate=new Date(Data1[0].TravelStartDate);
											////alert("stdate isss"+stdate);
											edate=new Date(Data1[0].TravelEndDate);
											////alert("edate isss"+edate);
											}
											////alert("Data1 length isss"+Data1.length);
											TravelDataModel.setData({contextRows: Data1});
											TravelDataTable.setModel(TravelDataModel);
											TravelDataTable.bindAggregation("items", { path: "/contextRows", template : TravelDataTemplate});

										}
									});
				        }
                      ///////////verify expenses Data
                      
                      
                      function verifyTotalExpenses() {
      		        	
      		        	console.log("this return falsereturn false");
      		        	if(VehicleTravelDate.getValue()!=""){
      		        		vehtrdate=new Date(VehicleTravelDate.getValue());
      		        	}
      		        	
      		        	
      		        	if(stdate!=null&&edate!=null){
      		        		////alert("No of days"+NumberOfDays.getValue());
      		        		////alert(stdate);
      		        		////alert(edate);
      		        		 var enddate=TravelEndDate.getValue();
      	               		  var startdate=TravelStartDate.getValue();
      	               		  console.log("enddate isssssssss"+enddate);
      	               		  console.log("startdate isssssssss"+startdate);
      	               		  
      	                   	  
      	               		  var date1 = new Date(startdate);
      	               		  var date2 = new Date(enddate);
      	               		  
      	               		 
      	               		  var timeDiff = Math.abs(edate.getTime() - stdate.getTime());
      	               		  var diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24)); 
      	               		  differencedays=diffDays+1;
      	               		  ////alert(differencedays);
      	               		  console.log("differencedays isssssss"+differencedays);
      		        	}
      		        	
      		        	
      		        	
      		        	
      		        	
      		        	
      		        	
      		        	
      		        	console.log("Hotel Name issss"+HotelNameTF.getValue());
      		        	console.log("No of days areeee"+NumberOfDays.getValue());
      		        	console.log("Hotel cost isss"+HotelCost.getValue());
      		        	//alert("differencedays is"+differencedays);
      		        	//alert("days"+NumberOfDays.getValue());
      		        	//alert("parse no days"+parseFloat(NumberOfDays.getValue()));
      		        	//alert("parse differencedays is"+parseFloat(differencedays));
      		        	console.log("No of kms are"+numberKms.getValue());
      		        	//alert(NumberOfDays.getValue());
      		        	
      		        	 var d = new Date();
                  		  console.log("Today's date is"+d);
                  		 d.setDate(d.getDate() - 180);

                  		 console.log("bfore 180 days"+d);
                  		 	
                  		var date=d.toLocaleString().split(",")
                  		
      					if (HotelNameTF.getValue()== ''|| HotelNameTF.getValue()==0) {
      						HotelNameTF.setValueState(sap.ui.core.ValueState.Error);
      						sap.m.MessageToast.show("Please Enter Hotel Name..If not stayed Enter 'nill'" );
      						AccommodationPanel.setExpanded(true);		
      						HotelNameTF.focus();	
      						console.log("this return falsereturn false");
      							return false;
      						}
                  		
                  		if (!HotelNameTF.getValue().match(ValidationRegex.ATA_203_ALPHABETSNUMERIC)) {
      						HotelNameTF.setValueState(sap.ui.core.ValueState.Error);
      						sap.m.MessageToast.show("Please Enter Valid Hotel Name" );
      						AccommodationPanel.setExpanded(true);		
      						HotelNameTF.focus();	
      						console.log("this return falsereturn false");
      							return false;
      						}
      					
      					////else 
      						if (NumberOfDays.getValue().trim() == ''||NumberOfDays.getValue()==null||NumberOfDays.getValue()==undefined) {
      							AccommodationPanel.setExpanded(true);		
      							NumberOfDays.focus();	
      						NumberOfDays.setValueState(sap.ui.core.ValueState.Error);
      						sap.m.MessageToast.show("This field must not be empty" );
      							return false;
      						}
      					////else 
      						if (!numericValidationRegex.test(NumberOfDays.getValue())) {
  							AccommodationPanel.setExpanded(true);		
  							NumberOfDays.focus();	
  						NumberOfDays.setValueState(sap.ui.core.ValueState.Error);
  						sap.m.MessageToast.show("Only Numerical Values are Allowed" );
  							return false;
  						}
      					
      					////else 
      						if (HotelCost.getValue().trim() == ''||HotelCost.getValue()==null||HotelCost.getValue()==undefined) {
  							AccommodationPanel.setExpanded(true);		
  							HotelCost.focus();	
  							HotelCost.setValueState(sap.ui.core.ValueState.Error);
  						sap.m.MessageToast.show("This field must not be empty" );
  							return false;
  						}
                  		
      					////else 
      						if (parseFloat(NumberOfDays.getValue())>0) {
							////alert("NumberOfDays.getValue())>0");
							if(parseFloat(HotelCost.getValue())==0){
  							AccommodationPanel.setExpanded(true);		
  							HotelCost.focus();	
  							HotelCost.setValueState(sap.ui.core.ValueState.Error);
  						sap.m.MessageToast.show("Please Enter Hotel Bill" );
								
  						return false;
							}
  						}
                  		
  					////else 
  						if (parseFloat(HotelCost.getValue())>0) {
						////alert("HotelCost.getValue())>0");
						if(parseFloat(NumberOfDays.getValue())==0){
							AccommodationPanel.setExpanded(true);		
							NumberOfDays.focus();	
							NumberOfDays.setValueState(sap.ui.core.ValueState.Error);
						sap.m.MessageToast.show("Please Enter No Of Days Stayed" );
							
						return false;
						}
						}
                  		
      					/*else if (NumberOfDays.getValue()>differencedays) {
  							//alert("inside");
  							console.log("No of days.."+NumberOfDays.getValue());
  							console.log("differencedays.."+differencedays);
  							console.log("checkeditexpenses"+checkeditexpenses)
  							if(differencedays!=""){
      							AccommodationPanel.setExpanded(true);		
      							NumberOfDays.focus();	
      						NumberOfDays.setValueState(sap.ui.core.ValueState.Error);
      						sap.m.MessageToast.show("Please Enter Valid No of days based on your Travel start and End Dates" );
  								
      						return false;
  							}
      						}*/
                  		
                  		
                  		
                  		
                  		
  					////else 
  						if (!numericValidationRegex.test(HotelCost.getValue())) {
							AccommodationPanel.setExpanded(true);		
							HotelCost.focus();	
							HotelCost.setValueState(sap.ui.core.ValueState.Error);
						sap.m.MessageToast.show("Only Numerical Values are Allowed" );
							return false;
						}
                  		
  				
                  		
                  		
                  		
      					
      					
      					/*if(EditButton.getText()=="Edit"){
							
							console.log("+++++"+EditButton.getText());
							NumberOfDaysFlag=false;
						}*/
      						////else 
      							/*if(!NumberOfDaysFlag && EditButton.getText()=="Edit"){
      							NumberOfDaysFlag=false;
      							AccommodationPanel.setExpanded(true);		
      							NumberOfDays.focus();
      							NumberOfDays.setValueState(sap.ui.core.ValueState.Error);
      							sap.m.MessageToast.show("you can only enter integer or Float" );
      				         return false;
      						
      						}*/
      							
      						
      						
      							////else 
      								if (HotelCost.getValue().trim() == '') {
      							AccommodationPanel.setExpanded(true);		
      							HotelCost.focus();
      							 HotelCost.setValueState(sap.ui.core.ValueState.Error);
      							sap.m.MessageToast.show("This field must not be empty" );
      							return false;
      						}
      						////else 
      							/*if(!HotelCostFlag){
      							
      							AccommodationPanel.setExpanded(true);		
      							HotelCost.focus();
      							HotelCost.setValueState(sap.ui.core.ValueState.Error);
      							sap.m.MessageToast.show("you can only enter integer or Float" );
      				         return false;
      						}*/

      							
      						////else 
      							if (MiscellaneousTF.getValue().trim() == '') {
      								OthersPanel.setExpanded(true);		
      								MiscellaneousTF.focus();
      								MiscellaneousTF.setValueState(sap.ui.core.ValueState.Error);
      								sap.m.MessageToast.show("This field must not be empty" );
      									return false;
      								}
      								////else 
      									/*if(!MscFlag){
      									OthersPanel.setExpanded(true);		
          								MiscellaneousTF.focus();
      									MiscellaneousTF.setValueState(sap.ui.core.ValueState.Error);
      									sap.m.MessageToast.show("you can only enter integer or Float" );
      						         return false;
      								}*/
      									////else 
      									if(!numberKms.getValue().match(ValidationRegex.ATA_202_NUMERIC)){
      									VehicleDataPanel.setExpanded(true);	
      									numberKms.setValueState(sap.ui.core.ValueState.Error);
      									sap.m.MessageToast.show("you can enter only Numerical Values" );
      									return false;
      								}
      								
      								
      								////else
      									
      									 if (vehicleCost.getValue().trim() == '') {
      										VehicleDataPanel.setExpanded(true);		
      										vehicleCost.focus();
      										vehicleCost.setValueState(sap.ui.core.ValueState.Error);
      										sap.m.MessageToast.show("This field must not be empty" );
      											return false;
      										}
      										/*else if(!vehicleCostFlag){
      											
      											VehicleDataPanel.setExpanded(true);		
          										vehicleCost.focus();
      											sap.m.MessageToast.show("you can only enter integer or Float" );
      								         
      											return false;
      										
      										}*/
      										////else 
      											if(vehicleCost.getValue()>0 && VehicleTravelDate.getValue()==""){
      											
      												VehicleDataPanel.setExpanded(true);		
      												VehicleTravelDate.setValueState(sap.ui.core.ValueState.Error);
            			                			  sap.m.MessageToast.show("Please Select Date");
            			                			  return false;
      											
      											
      										
      										}
      										////else  
      											if(!vehdatevalue.match(ValidationRegex.ATA_201_ALPHA_NUMERIC)){
      											 
      											
      											VehicleDataPanel.setExpanded(true);
      											VehicleTravelDate.setValueState(sap.ui.core.ValueState.Error);
      			                			  sap.m.MessageToast.show("Vehicle Travel Date is Not Valid");
      			                			  return false;
      										 }
      										////else
      											if(vehtrdate!=null && !(vehtrdate.getTime()<=new Date().getTime())){//vehtraveldate.getTime()>new Date().getTime()
      											
      											VehicleDataPanel.setExpanded(true);
                         			  sap.m.MessageToast.show("Vehicle Travel Date is Not Valid");
                         			VehicleTravelDate.setValueState(sap.ui.core.ValueState.Error);
                         			return false;
                         			  
                         		  }
      							
      										////else  
      											if(vehtrdate!=null && vehtrdate.getTime()<=d.getTime()){
      											
      											VehicleDataPanel.setExpanded(true);
      											VehicleTravelDate.setValueState(sap.ui.core.ValueState.Error);
      			                			  sap.m.MessageToast.show("Please select date After"+date[0]);
      			                			  return false;
      										 }
      							
      											////else
          	      									
        	      									 if (stdate!=null&&edate!=null&&NumberOfDays.getValue()>0) {
        	      										//// alert("in check acc days");
        	      										 if(NumberOfDays.getValue()>differencedays){//<=
        	      											console.log('In  ifffff  first condition---');
        	      											//console.log("Ok");
        	      											//vehtrdate=new Date(VehicleTravelDate.getValue());
        	      											//// alert((stdate.getTime()<=vehtrdate.getTime())&&(vehtrdate.getTime()<=edate.getTime()));
        	      											AccommodationPanel.setExpanded(true);		
         	      											NumberOfDays.focus();
         	      										NumberOfDays.setValueState(sap.ui.core.ValueState.Error);
          	      										
         	      											sap.m.MessageToast.show("Please Enter Valid No of days based on your Travel start and End Dates" );
         	      											return false;
        	      											 
         	      											
        	      										 }//else{
              	      										
        	      											//AccommodationPanel.setExpanded(true);		
         	      											//NumberOfDays.focus();
         	      										//NumberOfDays.setValueState(sap.ui.core.ValueState.Error);
          	      										
         	      											//sap.m.MessageToast.show("Please Enter Valid No of days based on your Travel start and End Dates" );
         	      											//return false;
         	      										 //}
        	      										 
        	      										console.log('Before the condition-->'+stdate+edate+vehicleCost.getValue());
        	      										}
      							
        	      								////else    	      									
          	      									 if (VehicleTravelDate!="" || VehicleTravelDate!=null) {
          	      										
          	      										 if(vehicleCost.getValue()==0){
          	      											
          	      											VehicleDataPanel.setExpanded(true);		
          	      										vehicleCost.focus();
          	      									vehicleCost.setValueState(sap.ui.core.ValueState.Error);
               	      										
              	      											sap.m.MessageToast.show("Please Enter Vehicle Expenses" );
              	      											return false;
          	      										 }
          	      										 //}
          	      										}
        	      									 
      							
      							
      							
      										////else    	      									
      	      									 if (stdate!=null&&edate!=null&&vehicleCost.getValue()>0) {
      	      										 ////alert("in check date");
      	      										 //if(checkeditexpenses!="Edit" || vehtrdate!=null){
      	      										//vehtrdate=new Date(VehicleTravelDate.getValue());
      	      										 
      	      										 if((stdate.getTime()<=vehtrdate.getTime())&&(vehtrdate.getTime()<=edate.getTime())){
      	      											
      	      										 }else{
      	      										
      	      											 VehicleDataPanel.setExpanded(true);		
   	      											VehicleTravelDate.focus();
   	      										VehicleTravelDate.setValueState(sap.ui.core.ValueState.Error);
       	      										
      	      											sap.m.MessageToast.show("Select Valid Date Based on Your Travel Dates" );
      	      											return false;
      	      										 }
      	      										 //}
      	      										}
      							
      	      								
      							
         	      									////else
              	      									
            	      									 if (stdate==null&&edate==null&&HotelCost.getValue()>0) {
            	      										 
            	      										
                  	      										
            	      											AccommodationPanel.setExpanded(true);		
            	      											HotelCost.focus();
            	      											HotelCost.setValueState(sap.ui.core.ValueState.Error);
              	      										
             	      											sap.m.MessageToast.show("Accomodation Cost Will Not Be Provided For One Day");
             	      											return false;
             	      										
            	      										 
            	      										}
            	      									 var vdate=VehicleTravelDate.getValue();
            	      									 ////alert("vdate isss"+vdate);
            	      									 if(VehicleTravelDate.getValue()!=""){
            	      									 var vdatesplit=vdate.split("/");
            	      									 if((!vdatesplit[0]>0&&!vdatesplit[0]<=12)&&(!vdatesplit[1]>0&&!vdatesplit[1]<=31)){
            	      										////alert();
            	      										 VehicleDataPanel.setExpanded(true);		
           	      											VehicleTravelDate.focus();
           	      										VehicleTravelDate.setValueState(sap.ui.core.ValueState.Error);
               	      								
            	      										 sap.m.MessageToast.show("Please Select Valid Date");
         	      											return false;
         	      										
            	      									 }
            	      									 }
      							
      					HotelNameTF.setValueState(sap.ui.core.ValueState.Success);
      					HotelCost.setValueState(sap.ui.core.ValueState.Success);
      					NumberOfDays.setValueState(sap.ui.core.ValueState.Success);		
      					MiscellaneousTF.setValueState(sap.ui.core.ValueState.Success);
      					vehicleCost.setValueState(sap.ui.core.ValueState.Success);
      					VehicleTravelDate.setValueState(sap.ui.core.ValueState.Success);
      					//alert("returned");
      					checkeditexpenses="";
      					differencedays="";
      					//checktraveldata="";
      					return true;
            	      										
      			}	

                      
                      
                      
                      /////////////////////////////////////create expenses record
                      
                      function createExpenses(){
                    	  
                    	  console.log(ProjectNameCombo.getSelectedItem());
                    	  
                    	  if(ProjectNameCombo.getSelectedItem()!=null&&ProjectStageCombo.getSelectedItem()!=null&&ProjectNameCombo.getSelectedItem().getText()!=""&&ProjectStageCombo.getSelectedItem().getText()!=""){
					    
                    if(verifyTotalExpenses()){
					    console.log(oBG.getSelectedIndex());		
					    numberKmsFlag=true;
					    
						if(oBG.getSelectedIndex()=="0"){		   
							if(numberKms.getValue()==""||numberKms.getValue()==null||numberKms.getValue()==undefined){
								
								numberKms.setValueState(sap.ui.core.ValueState.Error);
								VehicleDataPanel.setExpanded(true);		
								numberKms.focus();
								sap.m.MessageToast.show("This Field must not be empty" );
								numberKmsFlag=false;
							}else{
								
								selectedVehicleType="Personal";
								numberKms.setValueState(sap.ui.core.ValueState.Success);
								numberKmsFlag=true;
							}
						
						}else{
							selectedVehicleType="Rent";
						}
						
						if(numberKmsFlag){
							
								var oJSONEntityData={};
								createJSONData={};
								
								
								oJSONEntityData.ProjectName = ProjectNameCombo.getSelectedItem().getText();
								oJSONEntityData.ProjectStage = ProjectStageCombo.getSelectedItem().getText();
								oJSONEntityData.EmployeeName = sessionUserId;
								oJSONEntityData.TotalExpenses = TotalAmountTF.getValue()+"";
								oJSONEntityData.TravelExPenses = TotalTravelExpenses.getValue()+"";
								oJSONEntityData.FoodExpenses = TotalFoodExpenses.getValue()+"";
								oJSONEntityData.AccomidationExpenses = HotelCost.getValue()+"";
								oJSONEntityData.NameOfTheHotel = HotelNameTF.getValue();
								oJSONEntityData.NumberOfDays = NumberOfDays.getValue();

								oJSONEntityData.MiscellanousExpenses=MiscellaneousTF.getValue()+"";
								oJSONEntityData.VehicleExpenses=vehicleCost.getValue()+"";
								oJSONEntityData.VehicleTravelDate=VehicleTravelDate.getValue()+"";
								oJSONEntityData.VehicleType=selectedVehicleType;
								oJSONEntityData.NumberOfKms=numberKms.getValue()+"";
								oJSONEntityData.Status="Waiting For Approval";
								
								
								createJSONData.JSONEntityData=oJSONEntityData;
								
								if(selectedExpensesDataId==null){
								
									selectedExpensesDataId=0;
								}
								createJSONData.KeyData = {
										
										ExpensesDataId : selectedExpensesDataId
								
								};
								
								
								createJSONData.JSONEntityData=oJSONEntityData;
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
										addFoodExpenses(response);
										addTravelExpenses(response);
										loadExpenses();
										
										selectedExpensesDataId="0";
										loadTravelData();
										loadFoodData();
										TravelDataTable.unbindAggregation();
										
										sap.m.MessageToast.show("Expenses Record Created SucessFully.");
										
										
										//ServerResponse.setText("Travel data inserted Successfully ID==>>"+response);
										TotalAmountTF.setValue("");
										
										vehicleCost.setValue(0);
										HotelCost.setValue(0);
										HotelCost.fireChange();
										HotelNameTF.setValue("");
										NumberOfDays.setValue("");
										MiscellaneousTF.setValue(0);
										//TotalCostofVehicle.setValue(0);
										numberKms.setValue("");
										MiscellaneousTF.fireChange();
										vehicleCost.fireChange();
										TotalTravelExpenses.fireChange();
										TotalFoodExpenses.fireChange();
										VehicleTravelDate.setValue("");
										 stdate=null;
										 edate=null;
										 
										
									},
									
									error : function(response) {
										console.log(
												"Request Failed==>",
												response);
										if (response.responseText
												.indexOf('<html>') == -1)
											sap.m.MessageToast.show(JSON.stringify(response.responseText));
										else
											sap.m.MessageToast.show("Invalid Service Name");
									},

								});
						}
						}
					    	
                    	  }else{
                    		  sap.m.MessageToast.show("Please Select Project Name and Project Stage");
                    	  }
                    	  }

                      
                      ////////////////////////load expenses
	
                     
                      
						 function verifyTravelDataFields() {
							 
							 console.log("start date isss"+TravelStartDate.getValue());
							 var enddate=new Date(TravelEndDate.getValue());
	                     	var startdate=new Date(TravelStartDate.getValue());
	                     	
	                     	 var d = new Date();
                   		  console.log("Today's date is"+d);
                   		 

                   		  d.setDate(d.getDate() - 180);

                   		 console.log("bfore 180 days"+d);
                   		 	
                   		var date=d.toLocaleString().split(",")
                   		 
                   		if(TravelStartDate.getValue()==null||TravelStartDate.getValue()==""||TravelStartDate.getValue()==undefined){
							 TravelStartDate.setValueState(sap.ui.core.ValueState.Error); 
							 sap.m.MessageToast.show("please select Start Date");
                  			 return false;
                   		 	}
                   		 	else if(startdate.getTime()<=d.getTime()){
								 TravelStartDate.setValueState(sap.ui.core.ValueState.Error); 
								 sap.m.MessageToast.show("please select Start Date After "+date[0]);
	                   			 return false;
							 }
							 
							 
							 else if(TravelEndDate.getValue()==null||TravelEndDate.getValue()==""||TravelEndDate.getValue()==undefined){
                            	TravelEndDate.setValueState(sap.ui.core.ValueState.Error);
								sap.m.MessageToast.show("please select End Date");
	                   			return false;
							 }

                   	//Maniteja start
							 
							 else  if(!TravelStartDate.getValue().match(ValidationRegex.ATA_201_ALPHA_NUMERIC)){
               				  TravelStartDate.setValueState(sap.ui.core.ValueState.Error);
                			  sap.m.MessageToast.show("Travel Start Date is Not Valid");
                			  return false;
							 }
							 
							 else  if(!TravelEndDate.getValue().match(ValidationRegex.ATA_201_ALPHA_NUMERIC)){
	               				  TravelStartDate.setValueState(sap.ui.core.ValueState.Error);
	                			  sap.m.MessageToast.show("Travel End Date is Not Valid");
	                			  return false;
								 }
                   		  
							 else if(startdate.getTime()>new Date().getTime()){
		                   			TravelStartDate.setValueState(sap.ui.core.ValueState.Error);
		                   			sap.m.MessageToast.show("Please Select Valid Start Date");
									
		                   			return false;
		                   		}
							 
							 else if(enddate.getTime()>new Date().getTime()){
								 TravelEndDate.setValueState(sap.ui.core.ValueState.Error);
		                   			sap.m.MessageToast.show("Please Select Valid End Date");
									
		                   			return false;
		                   		}
							 
							 
                     		else if(enddate<startdate){
                   			TravelEndDate.setValueState(sap.ui.core.ValueState.Error);
                			sap.m.MessageToast.show("Select Valid End Date Format");
                    		return false;
                		
                		                     }
                   //end		
                   		
                   		  
                   		
                   		else if(TransportCombo.getSelectedItem().getText()==""){
									
									TransportCombo.setValueState(sap.ui.core.ValueState.Error);
									sap.m.MessageToast.show("This field must not be empty");
										return false;
						 }else 
						 if (TraveledToTF.getValue().trim() == ''|| TraveledToTF.getValue()==0) {
							 TraveledToTF.setValueState(sap.ui.core.ValueState.Error);
							 sap.m.MessageToast.show("This field must not be empty");
							 return false;
						 }else if(!traveledToTFFlag){
										
							 TraveledToTF.setValueState(sap.ui.core.ValueState.Error);
							 sap.m.MessageToast.show("only Alphabets Values are allowed");
							 return false;
						}else if (TraveledFromTF.getValue().trim() == ''|| TraveledFromTF.getValue()==0) {
								TraveledFromTF.setValueState(sap.ui.core.ValueState.Error);
								sap.m.MessageToast.show("This field must not be empty");
								return false;
						}else if(!traveledfromTFFlag){
										
										TraveledFromTF.setValueState(sap.ui.core.ValueState.Error);
										sap.m.MessageToast.show("only Alphabets Values are allowed");
							         return false;
						}else if (traveledChargesTF.getValue().trim() == ''|| traveledChargesTF.getValue()==0) {
									traveledChargesTF.setValueState(sap.ui.core.ValueState.Error);
								sap.m.MessageToast.show("This field must not be empty");
									return false;
						}
									else if (traveledChargesTF.getValue().length>7) {
										traveledChargesTF.setValueState(sap.ui.core.ValueState.Error);
									sap.m.MessageToast.show("Please Enter Valid Amount");
										return false;
							
						}else if(!traveledChargesFlag){
									
									traveledChargesTF.setValueState(sap.ui.core.ValueState.Error);
									sap.m.MessageToast.show("Only Numerical Values are Allowed");
						         return false;
						}
						 TravelEndDate.setValueState(sap.ui.core.ValueState.Success);
						 TravelStartDate.setValueState(sap.ui.core.ValueState.Success);
						TraveledFromTF.setValueState(sap.ui.core.ValueState.Success);
						TraveledToTF.setValueState(sap.ui.core.ValueState.Success);
						traveledChargesTF.setValueState(sap.ui.core.ValueState.Success);		
						return true;
					}
						 
						 function verifyTravelDateFields(){
							 var sd=TravelStartDate.getValue()
							 ////alert(sd);
							 var ed=TravelEndDate.getValue()
							 ////alert(ed);
							 
							 var sdsplit=sd.split("/");
							 var edsplit=ed.split("/");
							 ////alert(sdsplit[0]);
							 ////alert(sdsplit[0]>0&&sdsplit[0]<=12);
							 ////alert(sdsplit[1]>0&&sdsplit[1]<=31);
							 ////alert(sdsplit[2].length<=2);
							 ////alert(1<=edsplit[0]<=12);
							 ////alert(1<=edsplit[1]<=31);
							 
							 if((sdsplit[0]>0&&sdsplit[0]<=12)&&(sdsplit[1]>0&&sdsplit[1]<=31)&&(sdsplit[2].length<=2)&&(edsplit[0]>0&&edsplit[0]<=12)&&(edsplit[1]>0&&edsplit[1]<=31)&&(edsplit[2].length<=2)){
								 ////alert("in ifff");
								 return true;
							 }
							 else{
								 sap.m.MessageToast.show("Please select Valid Dates");
								 return false;
							 }
						 }
						
						 /////////////////////////////////////////////////////////////////////////////
						    
						 ////////Load  Food Data into Grid 
						 loadExpenses();
						 loadFoodData();
						 function loadFoodData(){
					        	
						    	FoodDataTable.unbindAggregation();
						    	//foodDetailsTable.clearSelection();
								var foodData = {};
								foodData.EntityName = "EmployeeFoodExpenses";
	                             if(selectedExpensesDataId!=0&&selectedExpensesDataId!=null){
									
	                            	 foodData.Condition=[{ColumnName : "ExpensesDataId",Value : selectedExpensesDataId}];
								
								}else{
								
									foodData.Condition=[{ColumnName : "EmployeeName",Value : sessionUserId},{ColumnName : "Status",Value : "Created"}	
								];
								}
	                             
								foodData.Projection = {
										EmployeeFoodExpensesId:true,
										Date:true,
										FoodType:true,
										NameOfTheResturant : true,
										BillAmount:true,
									    EmployeeName:true,
									    Status:true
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
												////alert("inside food success");
												FoodDataTemp=Data;
											    var foodExpenses=0;
											    if(Data.length!=0){
											    	for(var i=0;i<Data.length;i++){
											    		
											    		foodExpenses=foodExpenses+parseFloat(Data[i].BillAmount);
											    	}
											    	
											    }
											    
											    TotalFoodExpenses.setValue(foodExpenses);
											    TotalFoodExpenses.fireChange();
											    selectedEmployeeFoodExpensesId=0;
											    FoodDataModel=new sap.ui.model.json.JSONModel();
												
												
											    console.log('Checking data ',Data);
												FoodDataModel.setData({contextRows: Data});
												FoodDataTable.setModel(FoodDataModel);
												FoodDataTable.bindAggregation("items", { path: "/contextRows", template : FoodDataTemplate});
											    
												console.log("food details table..............",Data);
											
												
											}
										});
					        }
						    ///////////////////////////////////////////////////////////////////////
						 function addFoodExpenses(ExpensesDataId){
								
								
		                        if(FoodDataTemp.length>0){ 
										
							    
									createJSONData.FoodData=FoodDataTemp;
									createJSONData.EmployeeName=sessionUserId;
									createJSONData.ExpensesDataId=ExpensesDataId+"";
									createJSONData.Status="Waiting For Approval";
									
									$.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/shopfloor/UpdateFoodExpenses.xsjs",
										contentType : "application/json",
										data : JSON
												.stringify(createJSONData),
										dataType : "json",
										async:false,
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
											console.log("Result==>",
													response);
										},
										error : function(response) {
											console.log(
													"Request Failed==>",
													response);
											if (response.responseText
													.indexOf('<html>') == -1)
												sap.m.MessageToast.show(JSON.stringify(response.responseText));
											else
												sap.m.MessageToast.show("Invalid Service Name");
										},

									});
							    		
							    		
							    	}	
							
						}

								
							    
							    
							    function addTravelExpenses(ExpensesDataId){
									
									
							    	if(TravelDataTemp.length>0){ 
										
							    		
										
							    		createJSONData={};
							    			createJSONData.TravelData=TravelDataTemp;
											createJSONData.EmployeeName=sessionUserId;
											createJSONData.ExpensesDataId=ExpensesDataId+"";
											createJSONData.Status="Waiting For Approval";
											$.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/shopfloor/UpdateTravelExpenses.xsjs",
											contentType : "application/json",
											data : JSON
													.stringify(createJSONData),
											dataType : "json",
											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
												console.log("Result==>",
														response);
											},
											error : function(response) {
												console.log(
														"Request Failed==>",
														response);
												if (response.responseText
														.indexOf('<html>') == -1)
													sap.m.MessageToast.show(JSON.stringify(response.responseText));
												else
													sap.m.MessageToast.show("Invalid Service Name");
											},

										});
							    		}
							    	
							}
						    
						    
						    ///////verify Food Data Fields
						 
						    function verifyFoodDataFields() {
						    	
						    	////alert("in verifyFoodDataFields()");
						    	////alert("selected food date"+FoodDate.getValue())
						    	////alert("Converted selected food date"+new Date(FoodDate.getValue()));
						    	////alert("stdate is"+stdate);
						    	////alert("edate"+edate);
								var  FoodCostValue=parseFloat(FoodCost.getValue());
								
								if(FoodDate.getDateValue()==null){
									
									FoodDate.setValueState(sap.ui.core.ValueState.Error);
									sap.m.MessageToast.show("This field must not be empty");
									 return false;
								}
								 var startdate=FoodDate.getDateValue();
								 
								  if(!(startdate.getTime()<=new Date().getTime())){
                        			  
                        			  sap.m.MessageToast.show("Date is Not Valid");
                        			  return false;
                        		  }else
								
								if (FoodHotelTF.getValue().trim() == ''|| FoodHotelTF.getValue()==0) {
									FoodHotelTF.setValueState(sap.ui.core.ValueState.Error);
										
									sap.m.MessageToast.show("This field must not be empty");
										return false;
									}
								  if (!FoodHotelTF.getValue().match(ValidationRegex.ATA_203_ALPHABETSNUMERIC)) {
										FoodHotelTF.setValueState(sap.ui.core.ValueState.Error);
											
										sap.m.MessageToast.show("Please Enter Valid Name");
											return false;
										}
									////else
										/*if(!FoodHotelTFFlag){
										
										FoodHotelTF.setValueState(sap.ui.core.ValueState.Error);
										sap.m.MessageToast.show("only Alphabets Values are allowed");
							         return false;
									}*/////else
								
								if (FoodCost.getValue().trim() == ''|| FoodCost.getValue()==0) {
									FoodCost.setValueState(sap.ui.core.ValueState.Error);
									sap.m.MessageToast.show("This field must not be empty");
									return false;
								}
								////else 
									if(!FoodCostFlag){
									FoodCost.setValueState(sap.ui.core.ValueState.Error);
									sap.m.MessageToast.show("This value must be numeric");
						         return false;
								}
								  
								////else
    									
  									 if (stdate==null&&edate==null&&vehicleCost.getValue()>0) {
  										//// alert("stdate"+stdate);
  										 ////alert("vehicleCost.getValue()"+vehicleCost.getValue());
  										////alert("edate"+edate);
  										//// alert("in verify food expenses 1 if");
  										////alert("checkeditexpenses"+checkeditexpenses);
  										////alert("vehtrdate"+vehtrdate);
  										 
  										// if(checkeditexpenses!="Edit" && vehtrdate!=null){
  											//alert("in verify food expenses 2 if");
  										vehtrdate=new Date(VehicleTravelDate.getValue());
  										selfooddate=new Date(FoodDate.getValue());
  										 if((vehtrdate.getTime()==selfooddate.getTime())){
  											
  										 }else{
  										
  											
										FoodDate.setValueState(sap.ui.core.ValueState.Error);
   										
  											sap.m.MessageToast.show("The Selected Date and the Selected Date in Expenses Travle Date Must Be Same" );
  											return false;
  										 }
  										 //}
  										}
								  
									 if (stdate!=null&&edate!=null) {
										//// alert("inside if when stdate and edate !=null");
										 if(stdate.getTime()<=new Date(FoodDate.getValue())&&(new Date(FoodDate.getValue())<=edate.getTime())){
											 console.log("Ok");
										 }
										 
										 else{
											 FoodDate.setValueState(sap.ui.core.ValueState.Error);
		   										
	  											sap.m.MessageToast.show("The Seletced Project:"+ProjectNameCombo.getSelectedItem().getText()+" And Selected Date:"+FoodDate.getValue()+"Doesn't Match With Your Travel Data");
	  											return false;
										 }
									 }
								  
								  
								  
								  
								  FoodHotelTF.setValueState(sap.ui.core.ValueState.Success);
								  FoodDate.setValueState(sap.ui.core.ValueState.Success);
								FoodCost.setValueState(sap.ui.core.ValueState.Success);		
								return true;
						}	

                         ///////////////////////////////////////////////////////////////////// 
						   
						    /////// inserting Food To Table 
						    function addFoodData(){
						    	
						    	console.log(FoodDate.getDateValue());
                      		  console.log(FoodDate.getValue());
                      		  
                      		  console.log("date format issssss"+new Date(FoodDate.getValue()));
                      		  
                      		  var conditondate=new Date("10/19/16"); //10/21/16
                      		  console.log("conditondate issssssss"+conditondate);
                      		  var conditondatenew=conditondate.getTime()
                      		  
                      		  console.log("conditondatenew issssssss"+conditondatenew);
                      		  
                      		 // var startdate=TravelStartDate.getDateValue();
                      		  var startdate=new Date(FoodDate.getValue());
                      		  console.log("startdate issssssss"+startdate);
                      		/*var travelexpenses = {};
                      		travelexpenses.EntityName = "EmployeeTravelExpenses";
                      		travelexpenses.Condition=[{ColumnName : "ClientName",Value : ProjectNameCombo.getSelectedItem().getText()},{ColumnName : "EmployeeName",Value : sessionUserId},{ColumnName : "Status",Value : 'Created'}
								];*/
							
                      		if(checkfoodeditexpenses=="Edit"){
                      			////alert("in food edit expenses");
                      			var count=ValidateFoodExpenses1();
                      			////alert(count);
                      			
                      			if(count>=1){
                      				////sap.m.MessageToast.show("Details Already Given for "+FoodCombo.getSelectedItem().getText()+" on "+FoodDate.getValue()+" ");
                      			UpdateEditFoodDetails();
                      			}
                      			else{
                      			////alert("checkeditexpenses"+checkeditexpenses);
                      				////if(checkeditexpenses=="Edit"){
                      				////alert("in if");
                      				////editFoodData1();
                      			////}else{
                      				////alert("in else");
                      				editFoodData();
                      			}
                      			
                      			
                      			//}
                      			//validateFoodExpenses();
                      		}
                      		
                      		
                      		else{
                      		
                      		
                      		
                      		if(checkeditexpenses=="Edit"){
                      			////alert("in edit expenses");
                      			var count=ValidateFoodExpenses1();
                      			////alert(count);
                      			
                      			if(count>=1){
                      			  FoodDate.setValueState(sap.ui.core.ValueState.Error);
                      				sap.m.MessageToast.show("Details Already Given for "+FoodCombo.getSelectedItem().getText()+" on "+FoodDate.getValue()+" ");
                      			}
                      			else{
                      			editFoodData();
                      			}
                      			//validateFoodExpenses();
                      		}
                      		
                      		
							
                      		else{
                      			
                      			if(stdate==null && edate==null){
                      				
                      				validateFoodExpenses();
                      				
                          			
                          			
                          		}
                      			
                      			else{
                      			
                      			//alert("in else");
							
							
										
											//if((stdate.getTime()<=startdate.getTime())&&(startdate.getTime()<=edate.getTime())){
										    	
										    	if(FoodCombo.getSelectedItem().getText()!=""){
												
										    	if(verifyFoodDataFields()){
										    		console.log("inside iff");
										    		
													var oJSONEntityData={};
													createJSONData={};
													oJSONEntityData.Date = FoodDate.getValue();
													oJSONEntityData.FoodType = FoodCombo.getSelectedItem().getText();
													oJSONEntityData.NameOfTheResturant=FoodHotelTF.getValue();
													oJSONEntityData.BillAmount=FoodCost.getValue();
													oJSONEntityData.EmployeeName=sessionUserId;
													
													if(selectedExpensesDataId!=0&&selectedExpensesDataId!=null){
														oJSONEntityData.Status="Waiting For Approval";
														oJSONEntityData.ExpensesDataId=selectedExpensesDataId+"";
													}else{
														    oJSONEntityData.Status="Created";
															oJSONEntityData.ExpensesDataId="";
											
													}
													
													if(selectedEmployeeFoodExpensesId==null&&selectedEmployeeFoodExpensesId==""){
														selectedEmployeeFoodExpensesId=0;
													}
													
													createJSONData.KeyData = {
															
															EmployeeFoodExpensesId : selectedEmployeeFoodExpensesId
													
													};
													
													createJSONData.JSONEntityData=oJSONEntityData;
													
													$.ajax({
														type : "POST",
														url : "/AtachiNGIMES/xsds/shopfloor/ValidateFoodExpenses.xsjs",
														contentType : "application/json",
														data : JSON
																.stringify(createJSONData),
														dataType : "json",
														beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
															console.log("Result==>",
																	response);
															
															console.log("length isssssssss"+response.length);
															
															count=response.length;
															
															if(count>=1){//&&response[0].Date==FoodDate.getValue()&&response[0].FoodType==FoodCombo.getSelectedItem().getText()
																sap.m.MessageToast.show("Details Already Given for "+FoodCombo.getSelectedItem().getText()+" on "+FoodDate.getValue()+" ");
															}
															
															
															
															else{
															
															$.ajax({
																type : "POST",
																url : "/AtachiNGIMES/xsds/shopfloor/AddOrUpdateFoodExpenses.xsjs",
																contentType : "application/json",
																data : JSON
																		.stringify(createJSONData),
																dataType : "json",
																beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
																	console.log("Result==>",
																			response);
																	
																	//ServerResponse.setText("Travel data inserted Successfully ID==>>"+response);
																	addFoodDataDialog.close();
																	removeFoodDataDialog.close();
																	loadFoodData();
																	selectedEmployeeFoodExpensesId=0;
																	
																	FoodHotelTF.setValue("");
																	FoodCost.setValue(0);
																},
																error : function(response) {
																	console.log(
																			"Request Failed==>",
																			response);
																	if (response.responseText
																			.indexOf('<html>') == -1)
																		sap.m.MessageToast.show(JSON.stringify(response.responseText));
																	else
																		sap.m.MessageToast.show("Invalid Service Name");
																},

															});
															
															
															}
															
															
															
															
															
														},
														error : function(response) {
															console.log(
																	"Request Failed==>",
																	response);
															if (response.responseText
																	.indexOf('<html>') == -1)
																sap.m.MessageToast.show(JSON.stringify(response.responseText));
															else
																sap.m.MessageToast.show("Invalid Service Name");
														},

													});
													
													
													
													
													
													
													
													
													
												
													}
										    	
										    }
												
												
												
												
												
											//}
											/*else{
												
												sap.m.MessageToast.show("The Seletced Project:"+ProjectNameCombo.getSelectedItem().getText()+" And Selected Date:"+FoodDate.getValue()+"Doesn't Match With Your Travel Data");
											}
*/
										
										
									
                      		}
                      		}
                      		}
						    }
						    
						    /////////////////////////Validate Food Expenses///////////////////
						    
						    
						    
						    function validateFoodExpenses(){
						    
						    	if(FoodCombo.getSelectedItem().getText()!=""){
								
						    	
						    		
									var oJSONEntityData={};
									createJSONData={};
									oJSONEntityData.Date = FoodDate.getValue();
									oJSONEntityData.FoodType = FoodCombo.getSelectedItem().getText();
									oJSONEntityData.EmployeeName=sessionUserId;
									
									createJSONData.JSONEntityData=oJSONEntityData;
									
									$.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/shopfloor/ValidateFoodExpenses.xsjs",
										contentType : "application/json",
										data : JSON
												.stringify(createJSONData),
										dataType : "json",
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
											console.log("Result==>",
													response);
											
											if(response.length>=1){
											
												sap.m.MessageToast.show("Details Already Given for "+FoodCombo.getSelectedItem().getText()+" on "+FoodDate.getValue()+" ");
												
											}
											else{
												
												////alert("in else");
												
												editFoodData();
												
											}
											
										},
										error : function(response) {
											console.log(
													"Request Failed==>",
													response);
											
											if (response.responseText
													.indexOf('<html>') == -1)
												sap.m.MessageToast.show(JSON.stringify(response.responseText));
											else
												sap.m.MessageToast.show("Invalid Service Name");
										},

									});
									
									
									
								
						    }else{
						    	sap.m.MessageToast.show("Please select a Type Of Food");
						    }
						    
						    	
						    	//return count;
						    	
						    } 
						    
						    
						    function editFoodData(){
						    	
						    	//alert("in editFoodData");

						    	var oJSONEntityData={};
								createJSONData={};
								oJSONEntityData.Date = FoodDate.getValue();
								oJSONEntityData.FoodType = FoodCombo.getSelectedItem().getText();
								oJSONEntityData.NameOfTheResturant=FoodHotelTF.getValue();
								oJSONEntityData.BillAmount=FoodCost.getValue();
								oJSONEntityData.EmployeeName=sessionUserId;
								
								if(selectedExpensesDataId!=0&&selectedExpensesDataId!=null){
									oJSONEntityData.Status="Waiting For Approval";
									oJSONEntityData.ExpensesDataId=selectedExpensesDataId+"";
								}else{
									    oJSONEntityData.Status="Created";
										oJSONEntityData.ExpensesDataId="";
						
								}
								
								
								if(selectedEmployeeFoodExpensesId==null&&selectedEmployeeFoodExpensesId==""){
									selectedEmployeeFoodExpensesId=0;
								}
								
								
								console.log("Date isssss"+oJSONEntityData.Date);
								console.log("FoodType isssss"+oJSONEntityData.FoodType);
								console.log("NameOfTheResturant issssssss"+oJSONEntityData.NameOfTheResturant);
								console.log("BillAmount isssssss"+oJSONEntityData.BillAmount);
								console.log("EmployeeName issssssssss"+oJSONEntityData.EmployeeName);
								console.log("selectedEmployeeFoodExpensesId isssssss"+selectedEmployeeFoodExpensesId);
								
								
								
								createJSONData.KeyData = {
										
										EmployeeFoodExpensesId : selectedEmployeeFoodExpensesId
								
								};
								
								
								
								
									createJSONData.JSONEntityData=oJSONEntityData;
									
									//var result=ValidateFoodExpenses1();
									
									//alert("result is"+result);
									
									
									
									if(verifyFoodDataFields()){
								
									$.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/shopfloor/AddOrUpdateFoodExpenses.xsjs",
										contentType : "application/json",
										data : JSON
												.stringify(createJSONData),
										dataType : "json",
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
											console.log("Result==>",
													response);
											
											//ServerResponse.setText("Travel data inserted Successfully ID==>>"+response);
											addFoodDataDialog.close();
											removeFoodDataDialog.close();
											loadFoodData();
											selectedEmployeeFoodExpensesId=0;
											
											FoodHotelTF.setValue("");
											FoodCost.setValue(0);
											
											//checkeditexpenses="";
											checkfoodeditexpenses="";
											
											console.log("checkeditexpenses value isssssss"+checkeditexpenses);
											console.log("checkfoodeditexpenses value isssssss"+checkfoodeditexpenses);
											
											//alert("Success");
											
										},
										error : function(response) {
											console.log(
													"Request Failed==>",
													response);
											if (response.responseText
													.indexOf('<html>') == -1)
												sap.m.MessageToast.show(JSON.stringify(response.responseText));
											else
												sap.m.MessageToast.show("Invalid Service Name");
										},

									});
									
									}
						    }
						    
						    function editFoodData1(){
						    	
						    	//alert("in editFoodData");

						    	var oJSONEntityData={};
								createJSONData={};
								oJSONEntityData.Date = FoodDate.getValue();
								oJSONEntityData.FoodType = selectedFoodType;
								oJSONEntityData.NameOfTheResturant=FoodHotelTF.getValue();
								oJSONEntityData.BillAmount=FoodCost.getValue();
								oJSONEntityData.EmployeeName=sessionUserId;
								
								if(selectedExpensesDataId!=0&&selectedExpensesDataId!=null){
									oJSONEntityData.Status="Waiting For Approval";
									oJSONEntityData.ExpensesDataId=selectedExpensesDataId+"";
								}else{
									    oJSONEntityData.Status="Created";
										oJSONEntityData.ExpensesDataId="";
						
								}
								
								
								if(selectedEmployeeFoodExpensesId==null&&selectedEmployeeFoodExpensesId==""){
									selectedEmployeeFoodExpensesId=0;
								}
								
								
								console.log("Date isssss"+oJSONEntityData.Date);
								console.log("FoodType isssss"+oJSONEntityData.FoodType);
								console.log("NameOfTheResturant issssssss"+oJSONEntityData.NameOfTheResturant);
								console.log("BillAmount isssssss"+oJSONEntityData.BillAmount);
								console.log("EmployeeName issssssssss"+oJSONEntityData.EmployeeName);
								console.log("selectedEmployeeFoodExpensesId isssssss"+selectedEmployeeFoodExpensesId);
								
								
								
								createJSONData.KeyData = {
										
										EmployeeFoodExpensesId : selectedEmployeeFoodExpensesId
								
								};
								
								
								
								
									createJSONData.JSONEntityData=oJSONEntityData;
									
									//var result=ValidateFoodExpenses1();
									
									//alert("result is"+result);
									
									
									
									if(verifyFoodDataFields()){
								
									$.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/shopfloor/AddOrUpdateFoodExpenses.xsjs",
										contentType : "application/json",
										data : JSON
												.stringify(createJSONData),
										dataType : "json",
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
											console.log("Result==>",
													response);
											
											//ServerResponse.setText("Travel data inserted Successfully ID==>>"+response);
											addFoodDataDialog.close();
											removeFoodDataDialog.close();
											loadFoodData();
											selectedEmployeeFoodExpensesId=0;
											
											FoodHotelTF.setValue("");
											FoodCost.setValue(0);
											
											//checkeditexpenses="";
											checkfoodeditexpenses="";
											
											console.log("checkeditexpenses value isssssss"+checkeditexpenses);
											console.log("checkfoodeditexpenses value isssssss"+checkfoodeditexpenses);
											
											//alert("Success");
											
										},
										error : function(response) {
											console.log(
													"Request Failed==>",
													response);
											if (response.responseText
													.indexOf('<html>') == -1)
												sap.m.MessageToast.show(JSON.stringify(response.responseText));
											else
												sap.m.MessageToast.show("Invalid Service Name");
										},

									});
									
									}
						    }
						    
						    
						    
						    /////-Rajesh
						    function ValidateFoodExpenses1(){
						    	var counts=0;
						    	if(FoodCombo.getSelectedItem().getText()!=""){
								
						    	
						    		
									var oJSONEntityData={};
									createJSONData={};
									oJSONEntityData.Date = FoodDate.getValue();
									oJSONEntityData.FoodType = FoodCombo.getSelectedItem().getText();
									oJSONEntityData.EmployeeName=sessionUserId;
									
									createJSONData.JSONEntityData=oJSONEntityData;
									
									$.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/shopfloor/ValidateFoodExpenses.xsjs",
										contentType : "application/json",
										data : JSON
												.stringify(createJSONData),
										dataType : "json",
										async:false,
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
										complete : function(data) {sap.ui.core.BusyIndicator.hide();},
										success : function(response) {
											////alert('in success');
											if(response.length>0){
												counts=1;
											}
											
											////alert('after asigning-->'+counts);
											console.log("Result==>",
													response);
																				
										},
										error : function(response) {
											console.log(
													"Request Failed==>",
													response);
											
											if (response.responseText
													.indexOf('<html>') == -1)
												sap.m.MessageToast.show(JSON.stringify(response.responseText));
											else
												sap.m.MessageToast.show("Invalid Service Name");
										},

									});
								
						    }else{
						    	sap.m.MessageToast.show("Please select a Type Of Food");
						    }
						    
						    	////alert('before returning'+counts);
						    	return counts;
						    	
						    }
						    
						    /////-Rajesh
						    function UpdateEditFoodDetails(){
						    	if(verifyFoodDataFields()){
						    	
						    	if(FoodCombo.getSelectedItem().getText()!=""){
								
						    		
									var oJSONEntityData={};
									createJSONData={};
									oJSONEntityData.Date = FoodDate.getValue();
									oJSONEntityData.FoodType = FoodCombo.getSelectedItem().getText();
									oJSONEntityData.NameOfTheResturant=FoodHotelTF.getValue();
									oJSONEntityData.BillAmount=FoodCost.getValue();
									oJSONEntityData.EmployeeName=sessionUserId;
						    		
									
									createJSONData.JSONEntityData=oJSONEntityData;
									
									$.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/shopfloor/UpdateEditFoodDetails.xsjs",
										contentType : "application/json",
										data : JSON
												.stringify(createJSONData),
										dataType : "json",
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},
										complete : function(data) {sap.ui.core.BusyIndicator.hide();},
										success : function(response) {
											////alert('in success');
											/*if(response.length>0){
												
											}*/
											////alert("Success");
											
											////alert('after asigning-->'+counts);
											addFoodDataDialog.close();
											removeFoodDataDialog.close();
											loadFoodData();
											FoodHotelTF.setValue("");
											FoodCost.setValue(0);
											FoodDate.setValueState(sap.ui.core.ValueState.Success);
											console.log("Result==>",
													response);
																				
										},
										error : function(response) {
											console.log(
													"Request Failed==>",
													response);
											
											if (response.responseText
													.indexOf('<html>') == -1)
												sap.m.MessageToast.show(JSON.stringify(response.responseText));
											else
												sap.m.MessageToast.show("Invalid Service Name");
										},

									});
								
						    }else{
						    	sap.m.MessageToast.show("Please select a Type Of Food");
						    }
						    	}
						    	////alert('before returning'+counts);
						    	
						    	
						    }
						    
						 //////////////////////////////////inserting travel Record///////////////////////////////
						 function addTravelData(){
							 
							console.log("selected item issssssss"+ProjectNameCombo.getSelectedItem().getText());
							 
							 if(verifyTravelDataFields()){
								 
							 if(verifyTravelDateFields()){
								 if(TransportCombo.getSelectedItem().getText()!=""){
									 
									
									var oJSONEntityData={};
									createJSONData={};
									oJSONEntityData.TraveledFrom = TraveledFromTF.getValue();
									oJSONEntityData.TraveledTo = TraveledToTF.getValue();
									oJSONEntityData.TravelStartDate=TravelStartDate.getValue();
									oJSONEntityData.TravelEndDate=TravelEndDate.getValue();
									oJSONEntityData.TraveledBy=TransportCombo.getSelectedItem().getText();
									oJSONEntityData.EmployeeName=sessionUserId;
									oJSONEntityData.TravelBillAmount=traveledChargesTF.getValue();
									oJSONEntityData.ClientName=ProjectNameCombo.getSelectedItem().getText();
									
									if(selectedExpensesDataId!=0&&selectedExpensesDataId!=null){
										oJSONEntityData.Status="Waiting For Approval";
										oJSONEntityData.ExpensesDataId=selectedExpensesDataId+"";
									
									}else{
										    oJSONEntityData.Status="Created";
											oJSONEntityData.ExpensesDataId="";
							
									}
									
									if(selectedEmployeeTravelExpensesId==null||selectedEmployeeTravelExpensesId==undefined){
										
										selectedEmployeeTravelExpensesId=0;
									
									}
                                    createJSONData.KeyData = {
											
											EmployeeTravelExpensesId : selectedEmployeeTravelExpensesId
									
									};
									createJSONData.JSONEntityData=oJSONEntityData;
									
									if(checkeditexpenses!="Edit"){
										
										$.ajax({
											type : "POST",
											url : "/AtachiNGIMES/xsds/shopfloor/ValidateTravelExpenses.xsjs",
											contentType : "application/json",
											data : JSON
													.stringify(createJSONData),
											dataType : "json",
											beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
												console.log("Result==>",
														response);
												console.log("length issssssss"+response.length);
												
												if(response.length>=1){
														
														sap.m.MessageToast.show("Details Already Given for the date:"+TravelStartDate.getValue()+" & "+TravelEndDate.getValue()+"");
														
													}
												else{
													
													$.ajax({
														type : "POST",
														url : "/AtachiNGIMES/xsds/shopfloor/AddOrUpdateTravelExpenses.xsjs",
														contentType : "application/json",
														data : JSON.stringify(createJSONData),
														dataType : "json",
														beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
															console.log("Result==>",response);
															
															loadTravelData();
															TraveledFromTF.setValue("");
															TraveledToTF.setValue("");
															TravelStartDate.setValue("");
															TravelEndDate.setValue("");
															TransportCombo.setValue("");
															//SelectedItemId(selectedTraveledBy);
															traveledChargesTF.setValue(0);
															addTravelDataDialog.close();
															removeTravelDataDialog.close();
															selectedEmployeeTravelExpensesId=0;
															//checktraveldata=differencedays;
															//checkeditexpenses="Edit";
															
														},
														error : function(response) {
															console.log("Request Failed==>",response);
															if (response.responseText.indexOf('<html>') == -1)
																sap.m.MessageToast.show(JSON.stringify(response.responseText));
															else
																sap.m.MessageToast.show("Invalid Service Name");
														},

													});
												}
												
												
												
												
											},
											error : function(response) {
												console.log(
														"Request Failed==>",
														response);
												if (response.responseText
														.indexOf('<html>') == -1)
													sap.m.MessageToast.show(JSON.stringify(response.responseText));
												else
													sap.m.MessageToast.show("Invalid Service Name");
											},

										});
										
										
										
									}
									
									
								/*	$.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/shopfloor/ValidateTravelExpenses.xsjs",
										contentType : "application/json",
										data : JSON
												.stringify(createJSONData),
										dataType : "json",
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
											console.log("Result==>",
													response);
											console.log("length issssssss"+response.length);
											
											if(response.length>=1){
													
													sap.m.MessageToast.show("Details Already Given for the date:"+TravelStartDate.getValue()+"");
													
												}*/
											else{
												
												$.ajax({
													type : "POST",
													url : "/AtachiNGIMES/xsds/shopfloor/AddOrUpdateTravelExpenses.xsjs",
													contentType : "application/json",
													data : JSON.stringify(createJSONData),
													dataType : "json",
													beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
														console.log("Result==>",response);
														
														loadTravelData();
														TraveledFromTF.setValue("");
														TraveledToTF.setValue("");
														TravelStartDate.setValue("");
														TravelEndDate.setValue("");
														TransportCombo.setValue("");
														//SelectedItemId(selectedTraveledBy);
														traveledChargesTF.setValue(0);
														addTravelDataDialog.close();
														removeTravelDataDialog.close();
														selectedEmployeeTravelExpensesId=0;
														//checktraveldata=differencedays;
														//checkeditexpenses="Edit";
														
													},
													error : function(response) {
														console.log("Request Failed==>",response);
														if (response.responseText.indexOf('<html>') == -1)
															sap.m.MessageToast.show(JSON.stringify(response.responseText));
														else
															sap.m.MessageToast.show("Invalid Service Name");
													},

												});
											}
											
											
											
											
			/*							},
										error : function(response) {
											console.log(
													"Request Failed==>",
													response);
											if (response.responseText
													.indexOf('<html>') == -1)
												sap.m.MessageToast.show(JSON.stringify(response.responseText));
											else
												sap.m.MessageToast.show("Invalid Service Name");
										},

									});
									
									*/
									
									
									
									
									
									
									
									
									
									}
							}
						 }
						}
                          ///////removing Travel Data////////////////
						 function RemoveTravelData() {
							 if(selectedEmployeeTravelExpensesId!=null&&selectedEmployeeTravelExpensesId!=""){
				                    var deleteJSONData = {};
				                 
				                    deleteJSONData.EntityName = "EmployeeTravelExpenses";
				                    deleteJSONData.SessionUser = sessionUserId;
				                    deleteJSONData.KeyData = {
				                    		EmployeeTravelExpensesId : selectedEmployeeTravelExpensesId
				                    };
			                    //ENTITY_BASED_KEY = deleteJSONData.KeyData;
			                    $.ajax({
			                                         type : "POST",
			                                         url : "/AtachiNGIMES/xsds/designer/DeleteService.xsjs",
			                                         contentType : "application/json",
			                                         data : JSON.stringify(deleteJSONData),
			                                         dataType : "json",
			                                         beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
			                                        	 selectedTravelDataTempId="";
			                                        	 console.log("data Removed");
			                                        	 closeTravelData();
			                                        	 loadTravelData();
			                                        	 
			                                        	 selectedEmployeeTravelExpensesId=0;
			                                         
			                                         },
			                                         error : function(response) {
			                                               console.log("Request Failed==>",
			                                                             response);
			                                               if (response.responseText
			                                                             .indexOf('<html>') == -1)
			                                            	   sap.m.MessageToast.show(JSON.stringify(response.responseText));
			                                               else
			                                            	   sap.m.MessageToast.show("Invalid Service Name");
			                                         },

			                                  });
			                    }

							}						

						/////////remove Food Data/////////////
						 function RemoveFoodData() {
								

			                    if(selectedEmployeeFoodExpensesId!=null&&selectedEmployeeFoodExpensesId!=""){
								var deleteJSONData = {};
			                 
			                    deleteJSONData.EntityName = "EmployeeFoodExpenses";
			                    deleteJSONData.SessionUser = sessionUserId;
			                    deleteJSONData.KeyData = {
			                    		EmployeeFoodExpensesId : selectedEmployeeFoodExpensesId
			                    };
			                    //ENTITY_BASED_KEY = deleteJSONData.KeyData;
			                    $.ajax({
			                                         type : "POST",
			                                         url : "/AtachiNGIMES/xsds/designer/DeleteService.xsjs",
			                                         contentType : "application/json",
			                                         data : JSON.stringify(deleteJSONData),
			                                         dataType : "json",
			                                         beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
			                                        	 selectedTravelDataTempId="";
			                                        	 console.log("data Removed");
			                                        	 closeFoodData();
			                                        	 loadFoodData();
			                                        	 selectedEmployeeFoodExpensesId=0;
			                                        	 
			                                         },
			                                         error : function(response) {
			                                               console.log("Request Failed==>",
			                                                             response);
			                                               if (response.responseText
			                                                             .indexOf('<html>') == -1)
			                                            	   sap.m.MessageToast.show(JSON.stringify(response.responseText));
			                                               else
			                                            	   sap.m.MessageToast.show("Invalid Service Name");
			                                         },

			                                  });
			                    }
							}						

						 function calculate(){
								
								TotalAmountTF.setValue(parseFloat(totalamount[0])+parseFloat(totalamount[1])+parseFloat(totalamount[2])+parseFloat(totalamount[3])+parseFloat(totalamount[4]));
							
								
							}
						//////Dialog close Functions/////////////// 
						function closefun(){
							refresh();
							oDialog.close();
						}
						
						function closeTravelD(){
							
							addTravelDataDialog.close();
							TraveledFromTF.setValue("");
							TraveledToTF.setValue("");
							TravelStartDate.setValue("");
							TravelEndDate.setValue("");
							traveledChargesTF.setValue("");
							
						}
						
						function closeFoodD(){
							addFoodDataDialog.close();
							FoodHotelTF.setValue("");
							FoodCost.setValue("");
							
						}
						
						
						///////Travel Data Attach Function
						
                      function editFoodDetails(){
                    	  
                    	  //alert("in editfood details");
                    	  
                    	  checkfoodeditexpenses=editFoodDataBtn.getText();
							
							FoodDate.setValue(selectedFoodDate);
							var oItem14 = new sap.ui.core.ListItem();
				              oItem14.setText(selectedFoodType);
							FoodCombo.setSelectedItem(oItem14);
							console.log(selectedNameOfTheResturant);
							FoodHotelTF.setValue(selectedNameOfTheResturant);
							FoodCost.setValue(selectedBillAmount);
							
							
							FoodHotelTF.fireChange();
							FoodCost.fireChange();
							
							addFoodDataDialog.open();
							
							
						}
                      
                      function editTravelDetails(){
							
							TraveledFromTF.setValue(selectedTraveledFrom);
							TraveledToTF.setValue(selectedTraveledTo);
							TravelStartDate.setValue(selectedTravelStartDate);
							//TravelStartDate.setEditable(false);
							TravelEndDate.setValue(selectedTravelEndDate);
							traveledChargesTF.setValue(selectedTravelBillAmount);
							TraveledFromTF.fireChange();
							TraveledToTF.fireChange();
							traveledChargesTF.fireChange();
							
							
							
							addTravelDataDialog.open();
							
						}
						
						TravelDataTable.attachSelectionChange(function(oEvent){
						
							var selectedRowIndex = oEvent.getParameter("listItem");
							selectedTravelStartDate = selectedRowIndex.getBindingContext().getProperty("TravelStartDate");
							selectedTravelEndDate = selectedRowIndex.getBindingContext().getProperty("TravelEndDate");
							selectedTraveledFrom = selectedRowIndex.getBindingContext().getProperty("TraveledFrom");
							selectedTraveledTo = selectedRowIndex.getBindingContext().getProperty("TraveledTo");
							selectedTraveledBy = selectedRowIndex.getBindingContext().getProperty("TraveledBy");
							selectedTravelBillAmount = selectedRowIndex.getBindingContext().getProperty("TravelBillAmount");
							
							
							 selectedEmployeeTravelExpensesId =selectedRowIndex.getBindingContext().getProperty("EmployeeTravelExpensesId");
							
							
							travelStartDateLabel.setText("Travel Start Date  : "+selectedTravelStartDate);
							travelEndDatelabel.setText("Travel  End Date : "+selectedTravelEndDate);
							TraveledFromlabel.setText("Traveled From  : "+selectedTraveledFrom);
							TraveledTolabel.setText("Traveled To :"+selectedTraveledTo);
							TraveledBylabel.setText("Traveled By  : "+selectedTraveledBy);
							TravelBillAmountlabel.setText("Cost Of Travel : "+selectedTravelBillAmount);
							
							
							
							removeTravelDataDialog.setContentWidth("1%");
							removeTravelDataDialog.open();
							});
						
						function editExpenses(){
							
							if(selectedStatus!="APPROVED"){
							 checkeditexpenses=EditButton.getText();
							 //alert(selectedProjectName+selectedProjectStage);
							 
							 var oItem12 = new sap.ui.core.ListItem();
				              oItem12.setText(selectedProjectName);
				              
				              
				              var oItem13 = new sap.ui.core.ListItem();
				              oItem13.setText(selectedProjectStage);
							 
							 
								ProjectNameCombo.setSelectedItem(oItem12);
								
								ProjectStageCombo.setSelectedItem(oItem13);
								
								//alert("Item @"+ProjectNameCombo.getItemAt(0));
								
								VehicleTravelDate.setValue(selectedVehicleTravelDate);
								HotelNameTF.setValue(selectedNameOfTheHotel);
								HotelNameTF.fireChange();
								NumberOfDays.setValue(selectedNumberOfDays);
								console.log("fire change 1234566775577..........."+selectedStatus);
								NumberOfDays.fireChange();
								
								console.log("vedmkfsmfdbjfnbdjgjnfbjnjsnbjcncjxnbvjbnxjnbcjxnjbn jnx"+selectedVehicleExpenses);
								HotelCost.setValue(selectedAccommodationExpenses);
								HotelCost.fireChange();
								
								MiscellaneousTF.setValue(selectedMiscelleanousExpenses);
						         
								if(selectedVehicleType=="Personal"){
						        	oBG.setSelectedIndex(0)  
							        oRB1.fireSelect();
							        numberKms.setValue(selectedNumberOfKms);
							        numberKms.fireChange();
								}else{
						            numberKms.setValue("");
						            oBG.setSelectedIndex(1);  
						            oRB2.fireSelect();
						        }
						        vehicleCost.setValue(selectedVehicleExpenses);     
								MiscellaneousTF.fireChange();
								vehicleCost.fireChange();
								TotalTravelExpenses.fireChange();
								TotalFoodExpenses.fireChange();
								
								console.log('selectedExpensesDataId',selectedExpensesDataId);
								if(selectedExpensesDataId!=null&&selectedExpensesDataId!=""){	
									loadTravelData();
									loadFoodData();
								}
								oDialog.close();
						}
							
						}
							
						function refresh(){
							
							//alert("in Refresh");
							//alert(TotalTravelExpenses.getValue());
							selectedExpensesDataId=0;
							
							loadExpenses();
							
							
							loadFoodData();
							loadTravelData();
							TotalAmountTF.setValue("");
							vehicleCost.setValue(0);
							HotelCost.setValue(0);
							HotelCost.fireChange();
							HotelNameTF.setValue("");
							NumberOfDays.setValue("");
							MiscellaneousTF.setValue(0);
							numberKms.setValue("");
							MiscellaneousTF.fireChange();
							//TotalTravelExpenses.setValue(0);
							vehicleCost.fireChange();
							TotalTravelExpenses.fireChange();
							TotalFoodExpenses.fireChange();
						}
						
						
						ExpensesDataTable.attachSelectionChange(function(oEvent){
							
							console.log("enter");
							var selectedRowIndex = oEvent.getParameter("listItem");
							selectedExpensesDataId= selectedRowIndex.getBindingContext().getProperty("ExpensesDataId")+"";
							selectedProjectName= selectedRowIndex.getBindingContext().getProperty("ProjectName");
							selectedProjectStage= selectedRowIndex.getBindingContext().getProperty("ProjectStage");
							selectedEmployeeName= selectedRowIndex.getBindingContext().getProperty("EmployeeName");
							selectedTotalExpenses= selectedRowIndex.getBindingContext().getProperty("TotalExpenses");
							selectedTravelExPenses= selectedRowIndex.getBindingContext().getProperty("TravelExPenses");
							selectedFoodExpenses= selectedRowIndex.getBindingContext().getProperty("FoodExpenses");
							selectedAccommodationExpenses= selectedRowIndex.getBindingContext().getProperty("AccomidationExpenses");
							selectedNameOfTheHotel= selectedRowIndex.getBindingContext().getProperty("NameOfTheHotel");
							selectedNumberOfDays= selectedRowIndex.getBindingContext().getProperty("NumberOfDays");
							selectedMiscelleanousExpenses= selectedRowIndex.getBindingContext().getProperty("MiscellanousExpenses");
							selectedVehicleExpenses= selectedRowIndex.getBindingContext().getProperty("VehicleExpenses");
							selectedVehicleTravelDate= selectedRowIndex.getBindingContext().getProperty("VehicleTravelDate");
							
							selectedVehicleType=  selectedRowIndex.getBindingContext().getProperty("VehicleType");
							selectedNumberOfKms= selectedRowIndex.getBindingContext().getProperty("NumberOfKms");
							selectedStatus= selectedRowIndex.getBindingContext().getProperty("Status");
							
							if(selectedRowIndex.getBindingContext().getProperty("Comments")!= null && selectedRowIndex.getBindingContext().getProperty("Comments")!=undefined && selectedRowIndex.getBindingContext().getProperty("Comments")!=''){
								selectedComments=selectedRowIndex.getBindingContext().getProperty("Comments");
							}else{
								selectedComments='';
							}
							if(selectedStatus=="APPROVED"){
								EditButton.setEnabled(false);
							}else{
								EditButton.setEnabled(true);
							}
							  totalexpenseslabel.setText("Total Expenses:"+selectedTotalExpenses+"/-");
 	                          travelexpenseslabel.setText("Travel Expenses:"+selectedTravelExPenses+"/-");
 	                          foodexpenseslabel.setText("Food Expenses:"+selectedFoodExpenses+"/-");
 	                          accommodationexpenseslabel.setText("Accommodation Expenses:"+selectedAccommodationExpenses+"/-");
 	                          vehicleexpenseslabel.setText("Vehicle Expenses:"+selectedVehicleExpenses+"/-");
 	                          Mscexpenseslabel.setText("Miscelleanous Expenses:"+selectedMiscelleanousExpenses+"/-");
 	                         selectedCommentslabel.setText("Comments:"+selectedComments);
 	                        selectedStatuslabel.setText("Status:"+selectedStatus);

							oDialog.open();
							
						});
						FoodDataTable.attachSelectionChange(function(oEvent){
							selectedRowIndex = oEvent.getParameter("listItem");
							selectedFoodDate = selectedRowIndex.getBindingContext().getProperty("Date");
							selectedFoodType = selectedRowIndex.getBindingContext().getProperty("FoodType");
							selectedNameOfTheResturant = selectedRowIndex.getBindingContext().getProperty("NameOfTheResturant");
							selectedBillAmount = selectedRowIndex.getBindingContext().getProperty("BillAmount");
							
							
							selectedEmployeeFoodExpensesId=selectedRowIndex.getBindingContext().getProperty("EmployeeFoodExpensesId");
							
							FoodDateLabel.setText("Dates  : "+selectedFoodDate);
							FoodTypelabel.setText("Food : "+selectedFoodType);
							ResturantNamelabel.setText("Name Of The Resturant : "+selectedNameOfTheResturant);
							BillAmountlabel.setText("Bill Amount :"+selectedBillAmount);
							removeFoodDataDialog.setContentWidth("1%");
							removeFoodDataDialog.open();
							
							});
						
						
					return vbox;
					}
			  }
			});
