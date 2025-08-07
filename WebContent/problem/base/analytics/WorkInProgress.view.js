sap.ui.jsview("problem.base.analytics.WorkInProgress", {

  /** Specifies the Controller belonging to this View. 
  * In the case that it is not implemented, or that "null" is returned, this View does not have a Controller.
  * 
  */ 
  getControllerName : function() {
    return "problem.base.analytics.WorkInProgress";
  },

  /** Is initially called once after the Controller has been instantiated. It is the place where the UI is constructed. 
  * Since the Controller is given to this method, its event handlers can be attached right away. 
  * @memberOf capareports.Demo
  */ 
  createContent : function(oController) {
    
       
   
        
    var oLayout4 = new sap.ui.commons.layout.MatrixLayout( {columns: 1, height: "100%",width: "100%"});
    
    oLayout4.createRow(createWorkInProgressChart());    
    return oLayout4;
    
    /*
     * This function is to create a Column chart showing Work In Progress Chart
     * */ 
    function createWorkInProgressChart()
    {
      //***********RuntimeUnitStatus start*************//
      
      var oModelRuntimeUnitStatus = new sap.ui.model.json.JSONModel();  
      
      $.get(xsOdataService+ "/SOLUTION.xsodata/SOLUTION?$format=json",function(data) {
        var returnValue = data.d.results;
        oModelRuntimeUnitStatus.setData({businessDataRuntimeUnitStatus:returnValue});
      },"json");


      // A Dataset defines how the model data is mapped to the chart 
      var oDatasetRuntimeUnitStatus = new sap.viz.ui5.data.FlattenedDataset({

        // a Column Chart requires exactly one dimension (x-axis) 
        dimensions : [ 
                      {
                        
                          axis : 1, // must be one for the x-axis, 2 for y-axis
                          name : 'Status', 
                          value : "{Status}"
                      } ,{
                        axis : 2, // must be one for the x-axis, 2 for y-axis
                        name : 'Current Operation Name', 
                        value : "{CurrentOperationName}"
                        
                      }
                      ],

                      // it can show multiple measures, each results in a new set of bars in a new color 
                      measures : [ 
                    // measure 1
                    {
                      name : 'UnitCount', // 'name' is used as label in the Legend 
                      value : '{UnitCount}' // 'value' defines the binding for the displayed value   
                    }
                    ],

        data : {
          // 'data' is used to bind the whole data collection that is to be displayed in the chart 
          path : "/businessDataRuntimeUnitStatus"
        }
      
      });

      // create a Bar chart
      var oColumnChartRuntimeUnitStatus = new sap.viz.ui5.Column({
        width : "100%",
        height : "400px",
        plotArea : {
          //'colorPalette' : d3.scale.category20().range()
        },
        title : {
          visible : true,
          text : 'Work In Progress'
        },
        dataset : oDatasetRuntimeUnitStatus
      });

      // attach the model to the chart and display it
      oColumnChartRuntimeUnitStatus.setModel(oModelRuntimeUnitStatus);
      oColumnChartRuntimeUnitStatus.addStyleClass("chartBorder");
      //**********************Defects per operation END*********************///
      return oColumnChartRuntimeUnitStatus;
      }
   
  }
 
});