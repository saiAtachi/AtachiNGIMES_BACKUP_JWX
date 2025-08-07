var ANALYTICS_AVAIL_LISTBOX=null;
sap.ui.jsview("problem.base.analytics.DefectsPerOperator", {

  /** Specifies the Controller belonging to this View. 
  * In the case that it is not implemented, or that "null" is returned, this View does not have a Controller.
  * 
  */ 
  getControllerName : function() {
    return "problem.base.analytics.DefectsPerOperator";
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
  /*
  function createDates(){
  // DATE Labels start
  var layoutDates = new sap.ui.commons.layout.MatrixLayout(
          {
            layoutFixed : true,
            //width : '170px',
            columns : 2,
            widths : [ '70px','90px' ]
          }); 
  
  var fromDateLabel = new sap.ui.commons.Label({
      text : "From Date:"
    });
       
    fromDatePicker = new sap.ui.commons.DatePicker({
      width: "10em",
      value: {
        path: "/dateValue",
        type: new sap.ui.model.type.Date({pattern: "yyyy-MM-dd"})
    }
    }).setTooltip("Start Date");

    
    var toDateLabel = new sap.ui.commons.Label({
      text : "To Date:"
    });
    
    toDatePicker = new sap.ui.commons.DatePicker({
      width: "10em",
      value: {
        path: "/dateValue",
        type: new sap.ui.model.type.Date({pattern: "yyyy-MM-dd"})
        //type: new sap.ui.model.type.Date({pattern: "yyyy-MM-dd"})
    }
    }).setTooltip("Select Date");
  
    var plotButton = new sap.ui.commons.Button({
        text: "Plot",
        press: refreshLayout
     });
          
    layoutDates.createRow(fromDateLabel, fromDatePicker); 
    layoutDates.createRow(toDateLabel, toDatePicker);
    layoutDates.createRow(plotButton);
    
    return layoutDates;
  }
  */
  
  
  var plotButton = new sap.ui.commons.Button({
      text: "Plot",
      press: refreshLayout
   });
  
  function refreshLayout(){
  	oLayout4.removeRow(1);
  	oLayout4.createRow(createDefectsPerOperatorChart());
  }
  
  var listBoxLayout1 = new sap.ui.commons.layout.MatrixLayout(
			{
				layoutFixed : true,				
				columns : 1
				//widths :['430px','200px']
				//width :'430px'
			});
  
  
  var oPanel = new sap.ui.commons.Panel({
  	text : "Filters",
      width : "100%",
      columns : 1
      
    });
  //listBoxLayout1.createRow(view,createDates());
  listBoxLayout1.createRow(view);
  listBoxLayout1.createRow(plotButton);
  oPanel.addContent(listBoxLayout1);
  // Date Labels END
  
  listBoxLayout.createRow(oPanel);
      
  
  var viewData = {};
  viewData.EntityName = "ApplicationUser";
  viewData.Projection = {
		  UserId : true
  };
  viewData.OrderBy = [ {ColumnName : "UserId",Desc:false}];
  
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
							text : data[index].UserId
						}));
  		  }
  },
  error : function(response) {
	   console.log("Request Failed==>",response);
	   
  }

});
	oLayout4.createRow(listBoxLayout);
	// FilterCreation END

	oLayout4.createRow(createDefectsPerOperatorChart());
	return oLayout4;
   
    
       
    
    /*
     * This function is to create a Column chart showing Defects
     * Per Operator.
     * */      
	function createDefectsPerOperatorChart()
	  {
		//***********Defects per operation start*************//
    	var itemString="";
    	items=ANALYTICS_SELECTED_LISTBOX.getItems();
    	for (var index = 0; index < items.length; index++) {
			if (items[index].getText() != "")
				itemString = itemString
						+ items[index].getText() + ";";
    	}
      var oModel = new sap.ui.model.json.JSONModel(); 
     
      $.get(xsOdataService+ "/OperatorDefects.xsodata/OPERATORDEFECTS?$format=json",function(data) {
        var returnValue = data.d.results;
        var returnValue1=[];
        for(var index = 0; index < items.length; index++){
        	for(var i = 0; i < returnValue.length; i++){
        		
        		if(returnValue[i].EmployeeName == items[index].getText()){
        			returnValue1.push(returnValue[i]);
        		}
        	}
        }
        // Filters Raj END
        oModel.setData({businessData:returnValue1});
      },"json");

  
      // A Dataset defines how the model data is mapped to the chart 
      var oDataset = new sap.viz.ui5.data.FlattenedDataset({

        // a Bar Chart requires exactly one dimension (x-axis) 
        dimensions : [ 
        {
          axis : 1, // must be one for the x-axis, 2 for y-axis
          name : 'Operator Name', 
          value : "{EmployeeName}"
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
        path : "/businessData"
      }
  
      });

  // create a Column chart for Defects per Operator
  var oColumnChartOperator = new sap.viz.ui5.Column({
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
      text : 'Defects Count Per Operator'
    },
    dataset : oDataset
  });

  // attach the model to the chart and display it
  oColumnChartOperator.setModel(oModel);
  
  return oColumnChartOperator;

	}
    
  }
 
});