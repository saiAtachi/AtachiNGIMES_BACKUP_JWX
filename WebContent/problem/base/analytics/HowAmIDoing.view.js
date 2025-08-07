sap.ui.jsview("problem.base.analytics.HowAmIDoing", {

  /** Specifies the Controller belonging to this View. 
  * In the case that it is not implemented, or that "null" is returned, this View does not have a Controller.
  * 
  */ 
  getControllerName : function() {
    return "problem.base.analytics.HowAmIDoing";
  },

  /** Is initially called once after the Controller has been instantiated. It is the place where the UI is constructed. 
  * Since the Controller is given to this method, its event handlers can be attached right away. 
  * @memberOf capareports.Demo
  */ 
  createContent : function(oController) {
	 var selectedTime = "";
    var protocol = '';
    var parts = (document.URL.substring()).split("://");
    if (parts.length == 2) {
      protocol = parts[0] + "://";
      rest = parts[1].split("/");
    } else {
      protocol = "";
      rest = parts[0].split("/");
    }

    xsOdataService = protocol + rest[0]
    + "/AtachiNGIMES";
    
    var oLayout4 = new sap.ui.commons.layout.MatrixLayout( {columns: 1, height: "100%",width: "100%"});
    
    var panelChartWAID = new sap.ui.commons.Panel({
        showCollapseIcon: false,
        title:null
        });
      panelChartWAID.destroyTitle();
      
      
      var oPanel = new sap.ui.commons.Panel({
        title : null,
        width : '280px'
      });
      
      function creatCombo(){
          // Create a ComboBox
             optNameComboTemplate = new sap.ui.core.ListItem(
                     {text: "{OptModel>OperationName}"});
             
             oComboBox4 = new sap.ui.commons.ComboBox({
               tooltip: "Operation Names",
               change : function(){
                       
                       var currentValue=this.getValue();
                          selectedTime = currentValue;
                       
                             
                          panelChartWAID.removeAllContent();
                           //panelChartAVG.addContent(oLayoutPanel);
                          panelChartWAID.addContent(createWIPHAIDChart());
                   }
                             
              });
             oComboBox4.addStyleClass("controlMargin");
                   
             var OptModel = new sap.ui.model.json.JSONModel();
             
             var viewData = {};
             viewData.EntityName = "Operation";
             viewData.Projection = {
            		 OperationName : true
             };
             viewData.OrderBy = [ {ColumnName : "OperationName",Desc:false}];
             
         $
           .ajax({
               type : "POST",
               url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
               contentType : "application/json",
               data : JSON.stringify(viewData),
               dataType : "json",
               beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
        
               OptModel.setData({
             	   dcsRows : data
                });
               
               
               
               sap.ui.getCore().setModel(OptModel,"OptModel");
                                                         
               oComboBox4
               .bindItems(
                       "OptModel>/dcsRows",
                       optNameComboTemplate);
               
               
               
                            
             }});
                        
         return oComboBox4;       
              
             }
        
      
      
      var oLabelTime = new sap.ui.commons.Label(); 
      oLabelTime.setText("Select Operation :  "); 
      oLabelTime.setDesign(sap.ui.commons.LabelDesign.Bold);
      
      var listBoxLayout = new sap.ui.commons.layout.MatrixLayout(
				{
					layoutFixed : true,
					width : '270px',
					columns : 2,
					widths : [ '100px', '150px' ]
				});
    listBoxLayout.createRow(oLabelTime,creatCombo());
      
      //oPanel.addContent(oLabelTime);
      oPanel.addContent(listBoxLayout);
      
      //rfl.addContent(oPanel);
      oLayout4.createRow(oPanel);
      
      panelChartWAID.addContent(createWIPHAIDChart());
      oLayout4.createRow(panelChartWAID);
        
    return oLayout4;
    
    
    
    
    /*
     * This function is to create a Column chart showing How current Employee
     * performing compared to others.
    * */ 
    function createWIPHAIDChart()
    {
      //***********RuntimeUnitStatus start*************//
      
      var oModelWIPHAID = new sap.ui.model.json.JSONModel();  
      
      $.get(xsOdataService+ "/WIPHAIDOING.xsodata/WIPHAIDOINGParameters(OPERATION='"+selectedTime+"')/Results?$format=json",function(data) {
        var returnValue = data.d.results;
        oModelWIPHAID.setData({businessDataWIPHAID:returnValue});
      },"json");

      // A Dataset defines how the model data is mapped to the chart 
      var oDatasetWIPHAID = new sap.viz.ui5.data.FlattenedDataset({

        // a Column Chart requires exactly one dimension (x-axis) 
        dimensions : [ 
                      {
                          axis : 1, // must be one for the x-axis, 2 for y-axis
                          name : 'Employee', 
                          value : "{EmployeeId}"
                      } 
                      /*,
                      
                      {
                        axis : 1, // must be one for the x-axis, 2 for y-axis
                        
                        name : 'Current Operation Name', 
                        value : "{CurrentOperationName}"  
                                              
                      }
                      ,
                      {
                        axis : 1, // must be one for the x-axis, 2 for y-axis
                        name : 'Status',  
                        value : '{Status}' 
                      }*/
                      
                      ],

                      // it can show multiple measures, each results in a new set of bars in a new color 
                      measures : [ 
                    // measure 1
                    {
                        
                        name : 'UnitCount', 
                        value : '{UnitCount}'
                    }
                    
                    ],
        
        // 'data' is used to bind the whole data collection that is to be displayed in the chart 
        data : {
          path : "/businessDataWIPHAID"
        }
      
      });

      // create a Bar chart
      var oColumnChartWIPHAID = new sap.viz.ui5.Column({
        
        width : "100%",
        height : "400px",
        plotArea : {
          //'colorPalette' : d3.scale.category20().range()
        },toolTip : {postRender : function(tooltipDomNode) {
    		

			var measureLabel = tooltipDomNode
					.selectAll('.v-body-measure-label');
			var measureValue = tooltipDomNode
					.selectAll('.v-body-measure-value');

			var dimensionLabel = tooltipDomNode
					.selectAll('.v-body-dimension-label');
			var dimensionValue = tooltipDomNode
					.selectAll('.v-body-dimension-value');

			tooltipDomNode.append('div').text(
					measureLabel.text() + " : "
							+ measureValue.text()).style({
				'font-weight' : 'bold'
			});

			
			measureLabel.remove();
			measureValue.remove();

			tooltipDomNode.append('div').text(
					dimensionLabel.text() + " : "
							+ dimensionValue.text()).style({
				'font-weight' : 'bold'
			});

			
			dimensionLabel.remove();
			dimensionValue.remove();
			




}},
        title : {
          visible : true,
          text : 'How Am I Doing - '+selectedTime
        },
        dataset : oDatasetWIPHAID
      });

      // attach the model to the chart and display it
      oColumnChartWIPHAID.setModel(oModelWIPHAID);
      
      //**********************Defects per operation END*********************///
      return oColumnChartWIPHAID;
      }
    
  }
 
});