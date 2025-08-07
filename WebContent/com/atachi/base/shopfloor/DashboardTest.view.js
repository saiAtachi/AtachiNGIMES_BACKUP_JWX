Array.prototype.removeValue = function(name, value) {
    var array = $.map(this, function(v, i) {
        return v["ConfigurationAttribute"][name] !== value ? null : v;
    });
    this.length = 0; 
    this.push.apply(this, array); 
};
sap.ui.jsview("com.atachi.base.shopfloor.DashboardTest", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.DashboardTest";
    },
    createContent: function(oController) {
    	 var oLayout = new sap.ui.commons.layout.MatrixLayout({
             columns: 1,
             width: "100%"
         }); 
    //********************	 
    	var seconds = 0;
 	    var minutes = 0;
 	    var hours = 0;
 	    var t;
   //********************** 	
 	    
   //**********************
 	    
 	   var theoreticalbatchqty = 0;
 	   var theoreticalpressspeed = 0;
 	   var totalbatchrunhours = 0;
 	   
   //***********************   
    	 var OperationDashboardPanel = new sap.ui.commons.Panel();
    	 OperationDashboardPanel.setTitle(new sap.ui.core.Title({
             text:  " OperationDashboard12345 ",
             width: "100%",
             //height: '500%'
         }));
    	 var OperationDashboardLayoutcell = new sap.ui.commons.layout.MatrixLayoutCell();
    	 OperationDashboardLayoutcell.setColSpan(4)
    	 
    	 var OperationDashboardLayout = new sap.ui.commons.layout.MatrixLayout({
            // layoutFixed: true,
             width: '1080px',
             columns: 4,
             widths: ['270px', '270px', '270px','270px']
         })
    	 
    	 var OperationLayout = new sap.ui.commons.layout.MatrixLayout({
             // layoutFixed: true,
              width: '1080px',
              columns: 1,
              widths: ['1080px']
          })
    	 
    	 var StatusLayout = new sap.ui.commons.layout.MatrixLayout({
             // layoutFixed: true,
              width: '1080px',
              columns: 4,
              widths: ['262px','262px','262px','262px']
          })
    	 
    	 var SatusLayoutcell = new sap.ui.commons.layout.MatrixLayoutCell();
		 SatusLayoutcell.setColSpan(4);
		 
    	 var processBMRLayout = new sap.ui.commons.layout.MatrixLayout({
             // layoutFixed: true,
              width: '1080px',
              columns: 3,
              widths: ['360px','360px','360px','360px']
          })
    	 
    	 var processBMRLayoutcell = new sap.ui.commons.layout.MatrixLayoutCell();
    	 processBMRLayoutcell.setColSpan(4);
		 
    	 
    	 var activityLayout = new sap.ui.commons.layout.MatrixLayout({
				layoutFixed : true,
				width : '1080px',
				columns : 3,
				widths : ['540px', '270px', '270px']
		 });
    	 
    	 var activityStartLayout = new sap.ui.commons.layout.MatrixLayout({
				layoutFixed : true,
				width : '540px',
				columns : 1,
				widths : ['540px']
		 });
    	 
    	 
    	 
    	 var activityStartLayoutcell = new sap.ui.commons.layout.MatrixLayoutCell();
    	 activityStartLayoutcell.setColSpan(4);
		 
    	 var activityOtherLayout = new sap.ui.commons.layout.MatrixLayout({
				layoutFixed : true,
				width : '540px',
				columns : 2,
				widths : ['270px', '270px']
		 });
    	 
    	 var activityOtherLayoutcell = new sap.ui.commons.layout.MatrixLayoutCell();
    	 activityOtherLayoutcell.setColSpan(4);
    	 
    	 
    	 var analyticLayout = new sap.ui.commons.layout.MatrixLayout({
				layoutFixed : true,
				width : '1080px',
				columns : 3,
				widths : ['360px','360px','360px']
		 });
    	 
    	 var analyticLayoutcell = new sap.ui.commons.layout.MatrixLayoutCell();
    	 analyticLayoutcell.setColSpan(4);
    	 
    	 var analyticChartLayout = new sap.ui.commons.layout.MatrixLayout({
				layoutFixed : true,
				width : '1080px',
				columns : 1,
				widths : ['360px','360px','360px']
		 });
 	 
    	 var analyticChartLayoutcell = new sap.ui.commons.layout.MatrixLayoutCell();
    	 analyticLayoutcell.setColSpan(4);
    	 
    	 
    	 var analyticLineChartLayout = new sap.ui.commons.layout.MatrixLayout({
				layoutFixed : true,
				width : '1080px',
				columns : 3,
				widths : ['360px','360px','360px']
		 });
	 
 	 var analyticLineChartLayoutcell = new sap.ui.commons.layout.MatrixLayoutCell();
 	 analyticLayoutcell.setColSpan(4);
 	 
    	 
    	 
    	 var batchLabel = new sap.ui.commons.Label({
             text: "Batch:"
         });
         var batchText = new sap.ui.commons.TextField({
             editable: true,
             change : function(){
            	// moldsizeflag = false;
					if(batchText.getValue() !='' && batchText.getValue() != null && batchText.getValue() != undefined)
					{
						batchText.setValueState(sap.ui.core.ValueState.Success);
						//moldsizeflag = true;
						
					}
             }
         });
         
       var ProductTypeLabel = new sap.ui.commons.Label({
             text: "Product Type:"
         });
         
        var ProductTypedropdown = new sap.ui.commons.DropdownBox({
             editable: true,
             change: function(oEvent) {
            			
					 if(ProductTypedropdown.getValue() !='' && ProductTypedropdown.getValue() != null && ProductTypedropdown.getValue() != undefined && ProductTypedropdown.getValue() != 'Select') {
						 ProductTypedropdown.setValueState(sap.ui.core.ValueState.Success);
					}
					 
					// alert("")
					
					 ProductionTypedropdown.removeAllItems();
					 var productvalue = ProductTypedropdown.getValue()+"__1";
	            	 var oAttributeOperationDashboardProductionData = {};
	            	 oAttributeOperationDashboardProductionData.EntityName = "AttributeSet";
	            	 oAttributeOperationDashboardProductionData.Condition =  [{ColumnName : "EntityName",Value : "Part"},{ColumnName : "EntityKey",Value : productvalue}];

	            	 oAttributeOperationDashboardProductionData.schemaName = schemaPackName;
	            	 oAttributeOperationDashboardProductionData.cdsName = cdsName;
	            			$.ajax({type : "POST",url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
	            				contentType : "application/json",
	            				data     : JSON.stringify(oAttributeOperationDashboardProductionData),
	            				dataType : "json",
	            				async:false,
	            				beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) 
	            				{
	            					
	            					var theoreticalbatchqtysmall = parseInt(data[0].Integer_2);
	            					var theoreticalbatchqtylarge = parseInt(data[0].Integer_3);
	            					
	            					ProductionTypedropdown.addItem(new sap.ui.core.ListItem({
	            				           text: "Select"
	            				       }));
	            					
	            					if(theoreticalbatchqtysmall > 0) {
	            						ProductionTypedropdown.addItem(new sap.ui.core.ListItem({
	            				           text: "Small Production "+"["+theoreticalbatchqtysmall+"]"
	            				       }));
	            						
	            					}
	            					if(theoreticalbatchqtylarge >0) {
	            						ProductionTypedropdown.addItem(new sap.ui.core.ListItem({
		            				           text: "Large Production "+"["+theoreticalbatchqtylarge+"]"
		            				       }));
	            					}
	            						
	            					
	            			    },
	            				error : function(response) {
	            					console.log("Request Failed==>",response);
	            					if (response.responseText.indexOf('<html>') == -1)
	            						ServerResponse.setText(JSON.stringify(response.responseText));
	            					else
	            						ServerResponse.setText("Invalid Service Name");
	            				},
	            				
	            		  });
             }				  
         });
        ProductTypedropdown.addItem(new sap.ui.core.ListItem({
             text: "Select"
         }));
        
        var ProductionTypeLabel = new sap.ui.commons.Label({
            text: "Production Type:"
        });
        
       var ProductionTypedropdown = new sap.ui.commons.DropdownBox({
            editable: true,
            change: function(oEvent) {
            	 if(ProductionTypedropdown.getValue() !='' && ProductionTypedropdown.getValue() != null && ProductionTypedropdown.getValue() != undefined && ProductionTypedropdown.getValue() != 'Select') {
            		 ProductionTypedropdown.setValueState(sap.ui.core.ValueState.Success);
				}
            	 
            	
            	 
            	 
            }
        });
       ProductionTypedropdown.addItem(new sap.ui.core.ListItem({
            text: "Select"
        }));
       /*ProductionTypedropdown.addItem(new sap.ui.core.ListItem({
           text: "Large Production"
       }));
       ProductionTypedropdown.addItem(new sap.ui.core.ListItem({
           text: "Small Production"
       }));*/
       
       var ActualqtyLabel = new sap.ui.commons.Label({
           text: "Actual Qty:"
       });
       var ActualQtyText = new sap.ui.commons.TextField({
           editable: true,
           change  : function(){
        	   if(ActualQtyText.getValue() !='' && ActualQtyText.getValue() != null && ActualQtyText.getValue() != undefined)
				{
        		   ActualQtyText.setValueState(sap.ui.core.ValueState.Success);					
				}
           }
       });
       
       var PressNameLabel = new sap.ui.commons.Label({
           text: "Press Name:"
       });
       
      var PressNamedropdown = new sap.ui.commons.DropdownBox({
           editable: true,
           change: function(oEvent) {
        	   if(PressNamedropdown.getValue() !='' && PressNamedropdown.getValue() != null && PressNamedropdown.getValue() != undefined && PressNamedropdown.getValue() != 'Select') {
        		   PressNamedropdown.setValueState(sap.ui.core.ValueState.Success);
				}
        	   
        	   
           }
       });
      PressNamedropdown.addItem(new sap.ui.core.ListItem({
           text: "Select"
       }));
      
      var MaintenanceTypeLabel = new sap.ui.commons.Label({
          text: "Maintenance Type:"
      });
      
     var MaintenanceTypedropdown = new sap.ui.commons.DropdownBox({
          editable: true,
          change: function(oEvent) {
        	  if(MaintenanceTypedropdown.getValue() !='' && MaintenanceTypedropdown.getValue() != null && MaintenanceTypedropdown.getValue() != undefined && MaintenanceTypedropdown.getValue() != 'Select') {
        		  MaintenanceTypedropdown.setValueState(sap.ui.core.ValueState.Success);
        		  cleanButton.setText(MaintenanceTypedropdown.getValue());
        		  
        		  cleanButton.setStyled(false);
        		  cleanButton.addStyleClass("OperationDashboardbuttonClean-text");
				}
        	  else{
        		  cleanButton.setText("");
        	  }
        		  
          }
      });
     MaintenanceTypedropdown.addItem(new sap.ui.core.ListItem({
          text: "Select"
      }));
     
     
     var OperationDashboardLayout1 = new sap.ui.commons.layout.MatrixLayout({
          layoutFixed: true,
          width: '1080px',
          columns: 3,
          widths: ['360px', '360px', '360px']
      })
     var startButton = new sap.ui.commons.Button({
         width : '220px',
         height : '60px',
         text : "START",
         style: sap.ui.commons.ButtonStyle.Accept,
         icon: 'sap-icon://media-play',
         press: function(oControlEvent){
            if(verifyInputField()) {
            	seconds = 0; minutes = 0; hours = 0;
             	timerTextView.setText("00:00:00");
            	timer();
            	
            	var buttonid = oControlEvent.getSource().getId();
            	console.log("buttonid",buttonid);
            	var buttoncontrol = sap.ui.getCore().byId(buttonid);            
            	buttoncontrol.setStyled(false);
            	buttoncontrol.addStyleClass("OperationDashboardbutton-text");
          
            	
            	 var Batch  = batchText.getValue();
            	 var ProductType = ProductTypedropdown.getValue();
            	 var productionType = ProductionTypedropdown.getValue();
            	 var actualqty      = ActualQtyText.getValue();
            	 var pressName      = PressNamedropdown.getValue();
            	 var maintenance	= MaintenanceTypedropdown.getValue();
            	 var equipmentlodId = equipmentId(pressName);
            	 var oprationsName    = oprationName(maintenance);
    
            	 var JSNOData = {};
            	 var viewData = {};
            	 viewData.Cmd = "ADD";
            	 viewData.EntityName = "OperationDashboard Maintainance";
            	 JSNOData.BatchNumber = Batch;
            	 JSNOData.ProductType = ProductType;
            	 JSNOData.ProductionType = productionType;
            	 JSNOData.ActualQty = actualqty;
            	 JSNOData.PressName = pressName;
            	 JSNOData.Maintenance = maintenance;
            	 JSNOData.EquipmentLogId = equipmentlodId;
            	 JSNOData.StartTime = new Date();
            	 JSNOData.Status = "START";
            	 JSNOData.DataCollectedTime = new Date();
            	 viewData.JSONData = JSNOData;
            	 
            	 viewData.EquipmentName = pressName;
            	 viewData.OperationName  = oprationsName ;
                 viewData.schemaName = schemaPackName;
                 viewData.cdsName = cdsName;
                 $.ajax({
                     type: "POST",
                     url: "/"+schemaPackName+"/xsds/designer/AddOrRemoveDCSDataService.xsjs",
                     contentType: "application/json",
                     data: JSON.stringify(viewData),
                     dataType: "json",
                     beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                     complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                     success: function(data) {
                         console.log("result..", data);
                        
                     }
                 });
            }
         	
         }
     });
     
     var stopButton = new sap.ui.commons.Button({
         width : '220px',
         height : '60px',
         text : "STOP",
         style: sap.ui.commons.ButtonStyle.Accept,
         icon: 'sap-icon://stop',
         press: function(oControlEvent){
         	console.log("time-->"+t);
         	 clearTimeout(t);
         	 
         	var buttonid = oControlEvent.getSource().getId();
        	console.log("buttonid",buttonid);
        	var buttoncontrol = sap.ui.getCore().byId(buttonid);            
        	buttoncontrol.setStyled(false);
        	buttoncontrol.addStyleClass("OperationDashboardstopbutton-text");
        	
        	
        	
        	startButton.removeStyleClass("OperationDashboardbutton-text");
         	startButton.setStyled(true);
         	
         	performanceButton.setStyled(false);
         	performanceButton.addStyleClass("OperationDashboardbuttonPerformance-text");
         	
         	availabilityButton.setStyled(false);
         	availabilityButton.addStyleClass("OperationDashboardbuttonAval-text");
         	
         	qualityButton.setStyled(false);
         	qualityButton.addStyleClass("OperationDashboardbuttonQual-text");
         	
         	oeeeButton.setStyled(false);
         	oeeeButton.addStyleClass("OperationDashboardbuttonOEE-text");
         	 
         	 
         	 totalbatchrunhours = 0;
         	 	
         	 var Batch  = batchText.getValue();
         	 var TotTime = timerTextView.getText();
         	 var ProductType = ProductTypedropdown.getValue();
         	 var productionType = ProductionTypedropdown.getValue();
         	 
         	 var pressName      = PressNamedropdown.getValue();
         	 var maintenance	= MaintenanceTypedropdown.getValue();
         	 
         	 var JSNOData = {};
         	 var viewData = {};
         	 viewData.Cmd = "UPDATE";
         	 viewData.EntityName = "OperationDashboard Maintainance";
         	 viewData.BatchNumber = Batch;
         	 viewData.ProductType = ProductType;
         	 viewData.ProductionType = productionType;
         	 viewData.PressName = pressName;
         	 viewData.Maintenance = maintenance;
         	 viewData.EndTime = new Date();
         	 viewData.TotalTime = TotTime;
         	 viewData.Status = "STOP";
         	
              viewData.schemaName = schemaPackName;
              viewData.cdsName = cdsName;
              $.ajax({
                  type: "POST",
                  url: "/"+schemaPackName+"/xsds/designer/AddOrRemoveDCSDataService.xsjs",
                  contentType: "application/json",
                  data: JSON.stringify(viewData),
                  dataType: "json",
                  beforeSend: function(data) { sap.ui.core.BusyIndicator.show(0); },
                  complete: function(data) { sap.ui.core.BusyIndicator.hide(); },
                  success: function(data) {
                      console.log("result..", data);
                      
                      var runtimehrdata = data;
                      
                      for(var runtimeloop = 0;runtimeloop<runtimehrdata.length;runtimeloop++)
                    	  { 
                    	  
                    	  console.log("TotalTime",runtimehrdata[runtimeloop].TotalTime);
                    	  
                    	  if("TotalTime" in runtimehrdata[runtimeloop] && runtimehrdata[runtimeloop].TotalTime != "undefined" && runtimehrdata[runtimeloop].TotalTime != null)
                    		  {
                    		                     		 
                    	    
                    	    var batchrunhours = runtimehrdata[runtimeloop].TotalTime
                    	    
                    	    console.log("batchrunhours",batchrunhours);
                    	    
                    	    var batchrunhourssplit = batchrunhours.split(":");
                    	    
                    	    var cummbatchrunhours = parseFloat(batchrunhourssplit[0]+batchrunhourssplit[1]/60+batchrunhourssplit[2]/3600)
                    	    
                    	    totalbatchrunhours = cummbatchrunhours+totalbatchrunhours;
                    	  
                    		  }
                    	  }
                      
                      calculateOEEPerformance(totalbatchrunhours.toFixed(3));
                      
                      
                     
                  }
              });
         
         	 
         }         
     });
     var resetButton = new sap.ui.commons.Button({
         width : '220px',
         height : '60px',
         text : "RESET",
         style: sap.ui.commons.ButtonStyle.Accept,
         icon: 'sap-icon://restart',
         press: function(oControlEvent){
         	 seconds = 0; minutes = 0; hours = 0;
         	timerTextView.setText("00:00:00");
         	
         	var buttonid = oControlEvent.getSource().getId();
        	console.log("buttonid",buttonid);
        	var buttoncontrol = sap.ui.getCore().byId(buttonid);            
        	buttoncontrol.setStyled(false);
        	buttoncontrol.addStyleClass("OperationDashboardresetbutton-text");
         	
         	clean()
         	cleanButton.setText("");
         	cleanButton.removeStyleClass("OperationDashboardbutton-text");
         	cleanButton.setStyled(true);
         	
         	startButton.removeStyleClass("OperationDashboardbutton-text");
         	startButton.setStyled(true);
         	stopButton.removeStyleClass("OperationDashboardbutton-text");
         	stopButton.setStyled(true);
         	
         	performanceButton.removeStyleClass("OperationDashboardbuttonPerformance-text");
         	performanceButton.setStyled(true);
         	availabilityButton.removeStyleClass("OperationDashboardbuttonAval-text");
         	availabilityButton.setStyled(true);
         	qualityButton.removeStyleClass("OperationDashboardbuttonQual-text");
         	qualityButton.setStyled(true);
         	oeeeButton.removeStyleClass("OperationDashboardbuttonOEE-text");
         	oeeeButton.setStyled(true);
         	performanceButton.setText("");
         	availabilityButton.setText("");
         	qualityButton.setText("");
         	oeeeButton.setText("");
         }
         
     });
     var OperationDashboardTimerLayout = new sap.ui.commons.layout.MatrixLayout({
         layoutFixed: true,
         width: '1080px',
         columns: 3,
         widths: ['80px','540px', '540px']
     })
     var cleanButton = new sap.ui.commons.Button({
         text: "",
         width : '300px',
         height : '50px',
         style: sap.ui.commons.ButtonStyle.Accept,
         
     }).addStyleClass("OperationDashboardlable-text");
     var timerTextView = new sap.ui.commons.TextView(	{
			width : '300px',
	        height : '50px',
			textAlign:sap.ui.core.TextAlign.Center,
			text : "00:00:00",
			textAlign:sap.ui.core.TextAlign.Center,
			design: sap.ui.commons.TextViewDesign.H1
	 }).addStyleClass("OperationDashboardTimerlable-text");
     
     var OperationDashboardOEELayout = new sap.ui.commons.layout.MatrixLayout({
          layoutFixed: true,
          width: '1080px',
          columns: 4,
          widths: ['270px', '270px', '270px','270px']
      })
     var performanceTextView = new sap.ui.commons.TextView(	{
			text : "PERFORMANCE",
			width : '200px',
	        height : '50px',
			textAlign:sap.ui.core.TextAlign.Center,
			design: sap.ui.commons.TextViewDesign.H1
	 }).addStyleClass("OperationDashboardlable-text");
     var availabilityTextView = new sap.ui.commons.TextView(	{
			text : "AVAILABILITY",
			width : '200px',
	        height : '50px',
			textAlign:sap.ui.core.TextAlign.Center,
			design: sap.ui.commons.TextViewDesign.H1
	 }).addStyleClass("OperationDashboardlable-text");
     var qualityTextView = new sap.ui.commons.TextView(	{
			text : "QUALITY",
			width : '200px',
	        height : '50px',
			textAlign:sap.ui.core.TextAlign.Center,
			design: sap.ui.commons.TextViewDesign.H1
	 }).addStyleClass("OperationDashboardlable-text");
     var oeeTextView = new sap.ui.commons.TextView(	{
			text : "OEE",
			width : '200px',
	        height : '50px',
			textAlign:sap.ui.core.TextAlign.Center,
			design: sap.ui.commons.TextViewDesign.H1
	 }).addStyleClass("OperationDashboardlable-text");
     var performanceButton = new sap.ui.commons.Button({
         width : '200px',
         height : '150px',
         
     }).addStyleClass("OperationDashboardbuttondisplay-text");
     var availabilityButton = new sap.ui.commons.Button({
        // text: "RESET",
         width : '200px',
         height : '150px',
         
     }).addStyleClass("OperationDashboardbuttondisplay-text");
     
     
     
     var qualityButton = new sap.ui.commons.Button({
         width : '200px',
         height : '150px',
         
     }).addStyleClass("OperationDashboardbuttondisplay-text");
     var oeeeButton = new sap.ui.commons.Button({
         //text: "RESET",
         width : '200px',
         height : '150px',
         
     }).addStyleClass("OperationDashboardbuttondisplay-text");
     
     
     var operationButton = new sap.ui.commons.Button({
         text: "Mixing",
         width : '1080px',
         height : '100px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     var queuedButton = new sap.ui.commons.Button({
         text: "200",
         width : '262px',
         height : '100px',
         styled: false
     }).addStyleClass("blackbutton");
     
     
     var queuedTextView = new sap.ui.commons.TextView(	{
			text : "Queued",
			width : '200px',
	        height : '50px',
			textAlign:sap.ui.core.TextAlign.Center,
			design: sap.ui.commons.TextViewDesign.H1
	 }).addStyleClass("Purduelable-text");
     
     var startedButton = new sap.ui.commons.Button({
         text: "100",
         width : '262px',
         height : '100px',
         styled: false
     }).addStyleClass("yellobutton");
     
     
     var startedTextView = new sap.ui.commons.TextView(	{
			text : "Started",
			width : '200px',
	        height : '50px',
			textAlign:sap.ui.core.TextAlign.Center,
			design: sap.ui.commons.TextViewDesign.H1
	 }).addStyleClass("Purduelable-text");
     
     var completedButton = new sap.ui.commons.Button({
         text: "90",
         width : '262px',
         height : '100px',
         styled: false
     }).addStyleClass("greenbutton");
     
     var completedTextView = new sap.ui.commons.TextView(	{
			text : "Completed",
			width : '200px',
	        height : '50px',
			textAlign:sap.ui.core.TextAlign.Center,
			design: sap.ui.commons.TextViewDesign.H1
	 }).addStyleClass("Purduelable-text");
     
     var scrappedButton = new sap.ui.commons.Button({
         text: "20",
         width : '262px',
         height : '100px',
         styled: false
     }).addStyleClass("meroonbutton");
     
     var scrappedTextView = new sap.ui.commons.TextView(	{
			text : "Scrapped",
			width : '200px',
	        height : '50px',
			textAlign:sap.ui.core.TextAlign.Center,
			design: sap.ui.commons.TextViewDesign.H1
	 }).addStyleClass("Purduelable-text");
     
     
     var unitNumberLabel = new sap.ui.commons.Label({
         text: "Unit Number:"
     });
     unitNumberLabel.addStyleClass("unitLableText");
     var unitNumberText = new sap.ui.commons.TextField({
         editable: true,
         value:'LOT10000034',
         change : function(){/*
        	// moldsizeflag = false;
				if(batchText.getValue() !='' && batchText.getValue() != null && batchText.getValue() != undefined)
				{
					batchText.setValueState(sap.ui.core.ValueState.Success);
					//moldsizeflag = true;
					
				}
         */}
     }).addStyleClass("unitLableText");
     
     var workOrderNumberLabel = new sap.ui.commons.Label({
         text: "Work Order Number:"
     });
     workOrderNumberLabel.addStyleClass("unitLableText");
     var workOrderNumberText = new sap.ui.commons.TextField({
         editable: true,
         value:'LOT10000034',
         change : function(){/*
        	// moldsizeflag = false;
				if(batchText.getValue() !='' && batchText.getValue() != null && batchText.getValue() != undefined)
				{
					batchText.setValueState(sap.ui.core.ValueState.Success);
					//moldsizeflag = true;
					
				}
         */}
     }).addStyleClass("unitLableText");
     
     var lineClearenceButton = new sap.ui.commons.Button({
         text: "Line Clearance",
         width : '360px',
         height : '80px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     var processDataSetButton = new sap.ui.commons.Button({
         text: "Process Data Set",
         width : '360px',
         height : '80px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     var yieldButton = new sap.ui.commons.Button({
         text: "Yield Calculations",
         width : '360px',
         height : '80px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     var DCSButton = new sap.ui.commons.Button({
         text: "Data Collection Set",
         width : '360px',
         height : '80px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     
     var consumptionButton = new sap.ui.commons.Button({
         text: "Consumption",
         width : '360px',
         height : '80px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     var checkListButton = new sap.ui.commons.Button({
         text: "Check List",
         width : '360px',
         height : '80px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     
     var startOpButton = new sap.ui.commons.Button({
         text: "Start",
         width : '540px',
         height : '100px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     var holdButton = new sap.ui.commons.Button({
         text: "Hold",
         width : '270px',
         height : '50px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     var scrapButton = new sap.ui.commons.Button({
         text: "Scrap",
         width : '270px',
         height : '50px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     var splitMergeButton = new sap.ui.commons.Button({
         text: "Split/Merge",
         width : '270px',
         height : '50px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     var LossGainButton = new sap.ui.commons.Button({
         text: "Loss/Gain",
         width : '270px',
         height : '50px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     var workflowButton = new sap.ui.commons.Button({
         text: "Work Flow",
         width : '360px',
         height : '80px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     var workInstructionsButton = new sap.ui.commons.Button({
         text: "Work Instructions",
         width : '360px',
         height : '80px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     var AbbreviationsButton = new sap.ui.commons.Button({
         text: "Abruvations",
         width : '360px',
         height : '80px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     var lotHistoryButton = new sap.ui.commons.Button({
         text: "Lot History",
         width : '360px',
         height : '80px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     var wipButton = new sap.ui.commons.Button({
         text: "WIP",
         width : '360px',
         height : '80px',
         styled: false
     }).addStyleClass("PurduebuttonClean-text");
     
     
     //operationButton.setStyled(false);
     var operationStartedhtml = new sap.ui.core.HTML();
     
     
     operationStartedhtml.setContent('<div>'
             + '<object width="400px" height="240px" type="text/html" data="operationStarted.html?Performance=125">'
             + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
             + '</object>' + '</div>'
      );
     
     
     var operationCompletedhtml = new sap.ui.core.HTML();
     operationCompletedhtml.setContent('<div>'
             + '<object width="400px" height="240px" type="text/html" data="operationCompleted.html?Performance=125">'
             + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
             + '</object>' + '</div>'
      );
     
     
     var operationScrappedhtml = new sap.ui.core.HTML();
     operationScrappedhtml.setContent('<div>'
             + '<object width="400px" height="240px" type="text/html" data="operationScrapped.html?Performance=125">'
             + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
             + '</object>' + '</div>'
      );
     
     // Declarations part - end
     
     
     // ****************AnalyticChart*****************//
     var AnalyticChartoperationStartedhtml = new sap.ui.core.HTML();
     AnalyticChartoperationStartedhtml
		.setContent('<div>'
           + '<object width="310px" height="550px" type="text/html" data="com/atachi/base/analytics/StartChart.html?docid=null">'
           + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
           + '</object>' + '</div>'
    );
     
     var AnalyticChartoperationCompltedhtml = new sap.ui.core.HTML();
     AnalyticChartoperationCompltedhtml
		.setContent('<div>'
           + '<object width="340px" height="550px" type="text/html" data="com/atachi/base/analytics/CompletChart.html?docid=null">'
           + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
           + '</object>' + '</div>'
    );
     
     
     var AnalyticLineChartoperationCompltedhtml = new sap.ui.core.HTML();
     AnalyticLineChartoperationCompltedhtml
		.setContent('<div>'
           + '<object width="310px" height="550px" type="text/html" data="com/atachi/base/analytics/CompletLineChart.html?docid=null">'
           + '<p>Viz Charts was not loaded properly, Please contact Administator.</p>'
           + '</object>' + '</div>'
    );
     
     var oAttributeOperationDashboardData_part = {};
     oAttributeOperationDashboardData_part.EntityName = "Part";
     oAttributeOperationDashboardData_part.Condition =  [{ColumnName : "PartType",Value : "PRODUCT"}];
     oAttributeOperationDashboardData_part.Projection = {
    		 PartName: true,
         //PartRevision : true
     };
     oAttributeOperationDashboardData_part.schemaName = schemaPackName;
     oAttributeOperationDashboardData_part.cdsName = cdsName;
     $.ajax({
         type: "POST",
         url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
         contentType: "application/json",
         data: JSON.stringify(oAttributeOperationDashboardData_part),
         dataType: "json",
         beforeSend: function(data) {
             sap.ui.core.BusyIndicator.show(0);
         },
         complete: function(data) {
             sap.ui.core.BusyIndicator.hide();
         },
         success: function(data) {
             for (var i = 0; i < data.length; i++) {
            	 ProductTypedropdown.addItem(new sap.ui.core.ListItem({
                     text: data[i].PartName
                 }));
             }
            
         },
         error: function(response) {
             console.log("Request Failed==>", response);
             if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
             else ServerResponse.setText("Invalid Service Name");
         },
     });
     
     var oAttributeOperationDashboardData_pressname = {};
     oAttributeOperationDashboardData_pressname.EntityName = "Equipment";
     oAttributeOperationDashboardData_pressname.Condition =  [{ColumnName : "Category.EquipmentCategoryName",Value : "PRODUCTION"}];
     oAttributeOperationDashboardData_pressname.Projection = {
    		 EquipmentName: true,
         //PartRevision : true
     };
     oAttributeOperationDashboardData_pressname.schemaName = schemaPackName;
     oAttributeOperationDashboardData_pressname.cdsName = cdsName;
     $.ajax({
         type: "POST",
         url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
         contentType: "application/json",
         data: JSON.stringify(oAttributeOperationDashboardData_pressname),
         dataType: "json",
         beforeSend: function(data) {
             sap.ui.core.BusyIndicator.show(0);
         },
         complete: function(data) {
             sap.ui.core.BusyIndicator.hide();
         },
         success: function(data) {
             for (var i = 0; i < data.length; i++) {
            	 PressNamedropdown.addItem(new sap.ui.core.ListItem({
                     text: data[i].EquipmentName
                 }));
             }
            
         },
         error: function(response) {
             console.log("Request Failed==>", response);
             if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
             else ServerResponse.setText("Invalid Service Name");
         },
     });
     
     
     
     
     var oAttributeOperationDashboardMaintenance_Data = {};
     oAttributeOperationDashboardMaintenance_Data.EntityName = "ReasonCodes";
     oAttributeOperationDashboardMaintenance_Data.Condition =  [{ColumnName : "Category",Value : "EQUIPMENT MAINTENANCE"}];
     oAttributeOperationDashboardMaintenance_Data.Projection = {
    		 ReasonCodesName: true,
         //PartRevision : true
     };
     oAttributeOperationDashboardMaintenance_Data.schemaName = schemaPackName;
     oAttributeOperationDashboardMaintenance_Data.cdsName = cdsName;
     $.ajax({
         type: "POST",
         url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
         contentType: "application/json",
         data: JSON.stringify(oAttributeOperationDashboardMaintenance_Data),
         dataType: "json",
         beforeSend: function(data) {
             sap.ui.core.BusyIndicator.show(0);
         },
         complete: function(data) {
             sap.ui.core.BusyIndicator.hide();
         },
         success: function(data) {
             for (var i = 0; i < data.length; i++) {
            	 MaintenanceTypedropdown.addItem(new sap.ui.core.ListItem({
                     text: data[i].ReasonCodesName
                 }));
             }
            
         },
         error: function(response) {
             console.log("Request Failed==>", response);
             if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
             else ServerResponse.setText("Invalid Service Name");
         },
     });
     
     
     
     
     //************************************* Timer ********************************************
    
function add() {
 seconds++;
 if (seconds >= 60) {
     seconds = 0;
     minutes++;
     if (minutes >= 60) {
         minutes = 0;
         hours++;
     }
 }
 console.log(hours+":"+minutes+":"+seconds);
 timerTextView.setText ((hours ? (hours > 9 ? hours : "0" + hours) : "00") + ":" + (minutes ? (minutes > 9 ? minutes : "0" + minutes) : "00") + ":" + (seconds > 9 ? seconds : "0" + seconds));

 timer();
}
function timer() {
 t = setTimeout(add, 1000);
}
     //****************************************************************************************

function verifyInputField()
{
	
	if(batchText.getValue().trim() =='' || batchText.getValue() == null || batchText.getValue() == undefined)
	{
		batchText.setValueState(sap.ui.core.ValueState.Error);
		mbox("ERROR","Batch",ValidationMessages.ATA_0016_EMPTY);
		return false;
	}
	else if (ProductTypedropdown.getValue() == '' || ProductTypedropdown.getValue() == null || ProductTypedropdown.getValue() == undefined || ProductTypedropdown.getValue() == 'Select') {
		ProductTypedropdown.setValueState(sap.ui.core.ValueState.Error);
        mbox("ERROR", "Product Type", ValidationMessages.ATA_0016_EMPTY);
        return false;
    }
	else if (ProductionTypedropdown.getValue() == '' || ProductionTypedropdown.getValue() == null || ProductionTypedropdown.getValue() == undefined || ProductionTypedropdown.getValue() == 'Select') {
		ProductionTypedropdown.setValueState(sap.ui.core.ValueState.Error);
        mbox("ERROR", "Producttion Type", ValidationMessages.ATA_0016_EMPTY);
        return false;
    }
	else if(ActualQtyText.getValue().trim() =='' || ActualQtyText.getValue() == null || ActualQtyText.getValue() == undefined)
	{
		ActualQtyText.setValueState(sap.ui.core.ValueState.Error);
		mbox("ERROR","Actual Qty",ValidationMessages.ATA_0016_EMPTY);
		return false;
	}
	else if (PressNamedropdown.getValue() == '' || PressNamedropdown.getValue() == null || PressNamedropdown.getValue() == undefined || PressNamedropdown.getValue() == 'Select') {
		PressNamedropdown.setValueState(sap.ui.core.ValueState.Error);
        mbox("ERROR", "Press Name", ValidationMessages.ATA_0016_EMPTY);
        return false;
    }
	else if (MaintenanceTypedropdown.getValue() == '' || MaintenanceTypedropdown.getValue() == null || MaintenanceTypedropdown.getValue() == undefined || MaintenanceTypedropdown.getValue() == 'Select') {
		MaintenanceTypedropdown.setValueState(sap.ui.core.ValueState.Error);
        mbox("ERROR", "Maintenance Type", ValidationMessages.ATA_0016_EMPTY);
        return false;
    }
	
	
	
		
return true;
}

function equipmentId(pressName) {
	
	 var equipmentid;
     var oAttributeMapData = {};
		oAttributeMapData.EntityName = "Equipment";
		oAttributeMapData.Condition =  [{ColumnName : "EquipmentName",Value : pressName}];
		oAttributeMapData.Projection = {
				EquipmentId : true
		};
		oAttributeMapData.schemaName = schemaPackName;
		oAttributeMapData.cdsName = cdsName;
		$.ajax({type : "POST",url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			contentType : "application/json",
			data : JSON.stringify(oAttributeMapData),
			dataType : "json",
			async:false,
			beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) 
			{
				equipmentid = data[0].EquipmentId;
				
				
		    },
			error : function(response) {
				console.log("Request Failed==>",response);
				if (response.responseText.indexOf('<html>') == -1)
					ServerResponse.setText(JSON.stringify(response.responseText));
				else
					ServerResponse.setText("Invalid Service Name");
			},
			
	  });
		return equipmentid ;	
		
 
}

function oprationName(maintenance) {
	
	var oprationName;
    var oAttributeMapData = {};
		oAttributeMapData.EntityName = "ReasonCodes";
		oAttributeMapData.Condition =  [{ColumnName : "ReasonCodesName",Value : maintenance}];
		oAttributeMapData.Projection = {
				Operations: {
					OperationName : true
				}
		};
		oAttributeMapData.schemaName = schemaPackName;
		oAttributeMapData.cdsName = cdsName;
		$.ajax({type : "POST",url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			contentType : "application/json",
			data : JSON.stringify(oAttributeMapData),
			dataType : "json",
			async:false,
			beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) 
			{
				oprationName = data[0].Operations.OperationName;
				
				
		    },
			error : function(response) {
				console.log("Request Failed==>",response);
				if (response.responseText.indexOf('<html>') == -1)
					ServerResponse.setText(JSON.stringify(response.responseText));
				else
					ServerResponse.setText("Invalid Service Name");
			},
			
	  });
		return oprationName ;	
}

function clean() {
	batchText.setValue("");
	ProductTypedropdown.setValue("");
	ProductionTypedropdown.setValue("");
	ActualQtyText.setValue("");
	PressNamedropdown.setValue("");
	MaintenanceTypedropdown.setValue("");
	//cleanButton.setText("");
}

function calculateOEEPerformance(totalbatchrunhours){
	
	console.log("totalbatchrunhours",totalbatchrunhours);
	
	var productvalue = ProductTypedropdown.getValue()+"__1";
	
	console.log("productvalue",productvalue);
	
    var oAttributeOperationDashboardMapData = {};
    oAttributeOperationDashboardMapData.EntityName = "AttributeSet";
    oAttributeOperationDashboardMapData.Condition =  [{ColumnName : "EntityName",Value : "Part"},{ColumnName : "EntityKey",Value : productvalue}];

    oAttributeOperationDashboardMapData.schemaName = schemaPackName;
    oAttributeOperationDashboardMapData.cdsName = cdsName;
		$.ajax({type : "POST",url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
			contentType : "application/json",
			data : JSON.stringify(oAttributeOperationDashboardMapData),
			dataType : "json",
			async:false,
			beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) 
			{
				theoreticalpressspeed  = parseInt(data[0].Integer_1);
				if(ProductionTypedropdown.getValue().indexOf("Small Production")>=0)
					theoreticalbatchqty = parseInt(data[0].Integer_2);
				else
					theoreticalbatchqty = parseInt(data[0].Integer_3);
				/*
				 * Availability: (Run hours)/(Clean hours +Setup hours + Run hours)
				 */
				
	
				
				var batchavilability   =totalbatchrunhours/(totalbatchrunhours*2)
				
				batchavilability = parseFloat(batchavilability);
				
				console.log("batchavilability",batchavilability);
				
				availabilityButton.setText(batchavilability.toFixed(3));

				/*
				 * Performance: Theoretical Batch Qty/((Run Hours)* Theoretical Press Speed))
				 */
				
				var batchperformance = theoreticalbatchqty/(totalbatchrunhours*theoreticalpressspeed);
				
				var batchperformancefloat = batchperformance;
				
				
				performanceButton.setText(batchperformancefloat.toFixed(3));
				
		
				
				/*
				 * Quality: Actual/Theoretical Qty
				 */
				
				var batchquality = parseInt(ActualQtyText.getValue())/theoreticalbatchqty
				
				qualityButton.setText(batchquality.toFixed(3));
			    
				/*
				 * 
				 * OEE = A* P* Q
				 */
			

				var batchOEE = batchavilability*batchperformance*batchquality;
				
				oeeeButton.setText(batchOEE.toFixed(3));
				
				//clean();
				
		    },
			error : function(response) {
				console.log("Request Failed==>",response);
				if (response.responseText.indexOf('<html>') == -1)
					ServerResponse.setText(JSON.stringify(response.responseText));
				else
					ServerResponse.setText("Invalid Service Name");
			},
			
	  });
		
		
}	
		 var OperationLayoutcell = new sap.ui.commons.layout.MatrixLayoutCell();
		 OperationLayoutcell.setColSpan(4);
		 
		 var OperationDashboardLayoutcell1 = new sap.ui.commons.layout.MatrixLayoutCell();
		 OperationDashboardLayoutcell1.setColSpan(4);

		 var OperationDashboardLayoutcell2 = new sap.ui.commons.layout.MatrixLayoutCell();
		 OperationDashboardLayoutcell2.setColSpan(4);
		 
		 var OperationDashboardLayoutcell3 = new sap.ui.commons.layout.MatrixLayoutCell();
		 OperationDashboardLayoutcell3.setColSpan(4);
		 
		 
         OperationDashboardLayout.createRow(batchLabel,batchText,ProductTypeLabel,ProductTypedropdown)
         OperationDashboardLayout.createRow(ProductionTypeLabel,ProductionTypedropdown,ActualqtyLabel,ActualQtyText)
         OperationDashboardLayout.createRow(PressNameLabel,PressNamedropdown,MaintenanceTypeLabel,MaintenanceTypedropdown)
    	 OperationDashboardPanel.addContent(OperationDashboardLayout)
    	// OperationDashboardLayout1.createRow("","","")
    	 OperationDashboardLayout1.createRow(startButton,stopButton,resetButton)
    	 OperationDashboardPanel.addContent(OperationDashboardLayout1)
    	// OperationDashboardTimerLayout.createRow("","","")
    	 OperationDashboardTimerLayout.createRow("",cleanButton,timerTextView)
    	 OperationDashboardPanel.addContent(OperationDashboardTimerLayout)
    	 
    	 //OperationDashboardOEELayout.createRow("","","","")
    	 OperationDashboardOEELayout.createRow(performanceTextView,availabilityTextView,qualityTextView,oeeTextView)
    	 OperationDashboardOEELayout.createRow(performanceButton,availabilityButton,qualityButton,oeeeButton)
    	 OperationDashboardPanel.addContent(OperationDashboardOEELayout)
    	 
    	 //OperationDashboardLayoutcell.addContent(OperationDashboardPanel)
    	 OperationDashboardLayoutcell.addContent(OperationDashboardLayout);
         
         OperationDashboardLayoutcell1.addContent(OperationDashboardLayout1);
         OperationDashboardLayoutcell2.addContent(OperationDashboardTimerLayout);
         OperationDashboardLayoutcell3.addContent(OperationDashboardOEELayout);
         
         //Operation Dashboard changes -start
         OperationLayoutcell.addContent(operationButton);
         StatusLayout.createRow(queuedTextView,startedTextView,completedTextView,scrappedTextView);
         StatusLayout.createRow(queuedButton,startedButton,completedButton,scrappedButton);
         StatusLayout.createRow("","","","");
         StatusLayout.createRow(unitNumberLabel,unitNumberText,workOrderNumberLabel,workOrderNumberText);
         SatusLayoutcell.addContent(StatusLayout);
         
         processBMRLayout.createRow(lineClearenceButton,processDataSetButton,yieldButton);
         processBMRLayout.createRow(DCSButton,consumptionButton,checkListButton);
         processBMRLayoutcell.addContent(processBMRLayout);
         
         
         activityStartLayout.createRow(startOpButton);
         //activityStartLayoutcell.addContent(activityStartLayout);
         
         
         
         activityOtherLayout.createRow(holdButton,scrapButton);
         activityOtherLayoutcell.addContent(activityOtherLayout);
         
         activityStartLayoutcell.addContent(activityStartLayout);
         
         analyticLayout.createRow(operationStartedhtml,operationCompletedhtml,operationScrappedhtml);
         analyticLayoutcell.addContent(analyticLayout);
         
         analyticChartLayout.createRow(AnalyticChartoperationStartedhtml,AnalyticChartoperationCompltedhtml,AnalyticLineChartoperationCompltedhtml);
         analyticChartLayoutcell.addContent(analyticChartLayout);
         
         
         
        /* analyticLineChartLayout.createRow(AnalyticLineChartoperationCompltedhtml,AnalyticChartoperationCompltedhtml,AnalyticLineChartoperationCompltedhtml);
         analyticLineChartLayoutcell.addContent(analyticLineChartLayout);
         */
         
         //activityLayout.createRow(activityStartLayoutcell,activityOtherLayoutcell);
         //Operation Dashboard changes - end
    	 
    	 /*oLayout.createRow(OperationDashboardLayoutcell);
    	 oLayout.createRow(OperationDashboardLayoutcell1);
    	 oLayout.createRow(OperationDashboardLayoutcell2);
    	 oLayout.createRow(OperationDashboardLayoutcell3);*/
    	 //oLayout.createRow(OperationDashboardLayoutcell3);
    	 
    	 oLayout.createRow(OperationLayoutcell);
    	 oLayout.createRow(SatusLayoutcell);
    	 oLayout.createRow(processBMRLayoutcell);
    	 //oLayout.createRow(activityStartLayoutcell,activityOtherLayoutcell);
    	 
    	 oLayout.createRow(analyticLayoutcell);
    	 oLayout.createRow(analyticChartLayoutcell);
    	 //oLayout.createRow(analyticLineChartLayoutcell);
    	 //analyticLayout
    	 return oLayout;
    	 
    }
});