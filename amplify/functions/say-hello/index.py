
import json

def handler(event, context):
    
    arguments = event.get('arguments', {})
    name = arguments.get('name', 'World')
    
    
    return f"Hello, {name}!"
