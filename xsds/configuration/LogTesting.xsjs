

var level = $.request.parameters.get('level');
var message = $.request.parameters.get('message');

switch(level)
{
case "DEBUG":
	$.trace.debug(message);break;
case "INFO":
	$.trace.info(message);break;
case "WARNING":
	$.trace.warning(message);break;
case "ERROR":
	$.trace.error(message);break;
case "FATAL":
	$.trace.fatal(message);break;
default:
	$.trace.info("Invalid logging level.");
}
$.response.status = $.net.http.OK;
$.response.setBody("Logging success"+level+message);