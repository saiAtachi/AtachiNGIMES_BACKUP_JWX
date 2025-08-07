
var ANALYTICS_AVAIL_LISTBOX=null;



sap.ui.jsview("problem.base.analytics.DefectsPerOperation", {

  /** Specifies the Controller belonging to this View. 
  * In the case that it is not implemented, or that "null" is returned, this View does not have a Controller.
  * 
  */ 
  getControllerName : function() {
    return "problem.base.analytics.DefectsPerOperation";
  },

  /** Is initially called once after the Controller has been instantiated. It is the place where the UI is constructed. 
  * Since the Controller is given to this method, its event handlers can be attached right away. 
  * @memberOf capareports.Demo
  */ 
  createContent : function(oController) {
    
        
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
    
    
    // Getting All the Operation Name: Start
        // Create a ComboBox
           
          
    // Getting All the Operation Name: END
    
    
    var oLayout4 = new sap.ui.commons.layout.MatrixLayout( {columns: 1, height: "100%",width: "100%"});
    var view = sap.ui.view({
    	  viewName: "problem.base.analytics.ListBoxComponent", type: sap.ui.core.mvc.ViewType.JS});   
       	
    var listBoxLayout = new sap.ui.commons.layout.MatrixLayout(
			{	
				width : '430px',
				height : '70px',
				layoutFixed : true,				
				columns : 1				
			});
       
    
    var plotButton = new sap.ui.commons.Button({
        text: "Plot",
        press: refreshLayout
     });
        
    
    function refreshLayout(){
    	oLayout4.removeRow(1);
    	oLayout4.createRow(createDefectsPerOperationChart());
    }
    
    var listBoxLayout1 = new sap.ui.commons.layout.MatrixLayout(
			{
				layoutFixed : true,				
				columns : 1
				
			});
        
    var oPanel = new sap.ui.commons.Panel({
    	text : "Filters",
        width : "100%",
        columns : 1
        
      });
    listBoxLayout1.createRow(view);
    listBoxLayout1.createRow(plotButton);
    oPanel.addContent(listBoxLayout1);
    // Date Labels END
    
    listBoxLayout.createRow(oPanel);
        
    
    var viewData = {};
    viewData.EntityName = "Operation";
    viewData.Projection = {
 		   OperationName : true
    };
    viewData.OrderBy = [ {ColumnName : "OperationName",Desc:false}];
    
$.ajax({
      type : "POST",
      url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
      contentType : "application/json",
      data : JSON.stringify(viewData),
      dataType : "json",
      beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
     	
    	  for (var index = 0; data.length > index; index++)
    		  {
    		  ANALYTICS_AVAIL_LISTBOX.addItem(new sap.ui.core.ListItem(
						{
							text : data[index].OperationName
						}));
    		  }
    },
    error : function(response) {
 	   console.log("Request Failed==>",response);
 	   
    }

});
	oLayout4.createRow(listBoxLayout);
	// FilterCreation END

	oLayout4.createRow(createDefectsPerOperationChart());
    return oLayout4;
    
    /*
     * This function is to create a Column chart showing Defects
     * Per Operation.
     * */ 
    function createDefectsPerOperationChart()
    {
      //***********Defects per operation start*************//
    	var itemString="";
    	items=ANALYTICS_SELECTED_LISTBOX.getItems();
    	for (var index = 0; index < items.length; index++) {
			if (items[index].getText() != "")
				itemString = itemString
						+ items[index].getText() + ";";
    	}
    	 
        // A Dataset defines how the model data is mapped to the chart 
        var oDatasetOperation = new sap.viz.ui5.data.FlattenedDataset({

          // a Column Chart requires exactly one dimension (x-axis) 
          dimensions : [ 
          {
            axis : 1, // must be one for the x-axis, 2 for y-axis
            name : 'Operation Name', 
            value : "{OperationName}"
          } 
          ],

          // it can show multiple measures, each results in a new set of bars in a new color 
          measures : [ 
                      // measure 1
          {
            name : 'Defects', // 'name' is used as label in the Legend 
            value : '{Defects}' // 'value' defines the binding for the displayed value   
          }
          ],

          // 'data' is used to bind the whole data collection that is to be displayed in the chart 
          data : {
            path : "/businessDataOperation"
          }
        
        });

        // create a Bar chart
        var oColumnChartOperation = new sap.viz.ui5.Column({
          width : "100%",
          height : "100%",
          plotArea : {
            //'colorPalette' : d3.scale.category20().range()
          },/*,toolTip : {postRender : function(tooltipDomNode) {
      		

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
  			




  }},*/
          title : {
            visible : true,
            text : 'Defects Count Per Operation'
          },
          dataset : oDatasetOperation
        });

    	    	
      var oModelDefectOperation = new sap.ui.model.json.JSONModel();        
      //$.get(xsOdataService+ "/OPERATIONDEFECTS.xsodata/OPERATIONDEFECTS?$format=json&$filter=OperationName eq 'ICT' or OperationName eq 'Assembly'",function(data) {
      $.get(xsOdataService+ "/OPERATIONDEFECTS.xsodata/OPERATIONDEFECTS?$format=json",function(data) {
        var returnValue = data.d.results;
       var returnValue1=[];
        for(var index = 0; index < items.length; index++){
        	for(var i = 0; i < returnValue.length; i++){
        		
        		if(returnValue[i].OperationName == items[index].getText()){
        			returnValue1.push(returnValue[i]);
        		}
        	}
        }
        // Filters Raj END
        console.log("Return Value",returnValue1);
        oModelDefectOperation.setData({businessDataOperation:returnValue1});
        oColumnChartOperation.setModel(oModelDefectOperation);
      },"json");
      
      
      
     
      // attach the model to the chart and display it
     
      //**********************Defects per operation END*********************///
      return oColumnChartOperation;
      }
    
  }
 
});