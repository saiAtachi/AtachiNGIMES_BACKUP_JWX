sap.ui.jsview("com.atachi.base.shopfloor.Activities", {
  getControllerName: function() {
    return "com.atachi.base.shopfloor.Activities";
  },
  createContent: function(oController) {

    var layout = new sap.ui.commons.layout.MatrixLayout({layoutFixed: true,
      width: '1070px'});

    return layout;
  }});